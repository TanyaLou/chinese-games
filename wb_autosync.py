# -*- coding: utf-8 -*-
"""
LiZhong word bank auto-upload watcher.

Watches 词库备份.json in this folder. When the teacher exports a fresh
backup from the teacher page, this watcher commits and pushes it to
GitHub automatically - no need to double-click 一键上传.bat.

Runs hidden at Windows startup via pythonw.exe.
All logs are English on purpose (avoids Windows console encoding issues).
"""
import os
import sys
import io
import json
import time
import socket
import hashlib
import subprocess
import traceback
from datetime import datetime

ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(ROOT)

# ---- git location (same rule as 一键上传.bat) ----
GITROOT = r'C:\Users\17718\.workbuddy\binaries\PortableGit\versions\1.3.0'
if not os.path.exists(os.path.join(GITROOT, 'cmd', 'git.exe')):
    GITROOT = r'D:\Program Files\WorkBuddy\resources\vendor\PortableGit'
GIT = os.path.join(GITROOT, 'cmd', 'git.exe')
SYSPATH = GITROOT + r'\cmd;' + GITROOT + r'\mingw64\bin;' + os.environ.get('PATH', '')

STATE_DIR = os.path.join(ROOT, '.workbuddy')
STATE_FILE = os.path.join(STATE_DIR, 'wordbank_sync_state.json')
LOG_FILE = os.path.join(STATE_DIR, 'wordbank_autosync.log')
LOCK_DIR = os.path.join(STATE_DIR, 'upload.lock')
TARGET = os.path.join(ROOT, '词库备份.json')

CHECK_INTERVAL = 3      # seconds between polls
STABLE_SECONDS = 2      # hash must stay this long before upload
RETRY_SECONDS = 60      # cooldown after a failed push
SINGLETON_PORT = 47531  # prevents two watcher instances


# ---- single instance ----
try:
    _singleton = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
    _singleton.bind(('127.0.0.1', SINGLETON_PORT))
except OSError:
    sys.exit(0)  # another watcher already running


def log(msg):
    line = '[%s] %s\n' % (datetime.now().strftime('%Y-%m-%d %H:%M:%S'), msg)
    try:
        if not os.path.isdir(STATE_DIR):
            os.makedirs(STATE_DIR)
        with io.open(LOG_FILE, 'a', encoding='utf-8') as f:
            f.write(line)
    except Exception:
        pass


def run_git(args, timeout=180):
    env = os.environ.copy()
    env['PATH'] = SYSPATH
    env['GIT_TERMINAL_PROMPT'] = '0'  # no interactive prompt in background
    try:
        p = subprocess.run([GIT] + args, cwd=ROOT, env=env,
                           stdout=subprocess.PIPE, stderr=subprocess.STDOUT,
                           timeout=timeout)
        return p.returncode, p.stdout.decode('utf-8', 'replace')
    except subprocess.TimeoutExpired:
        return 1, 'TIMEOUT after %ds' % timeout
    except Exception as e:
        return 1, str(e)


def acquire_lock(timeout=30):
    """Atomic mkdir lock, shared with 一键上传.bat."""
    end = time.time() + timeout
    while time.time() < end:
        try:
            os.mkdir(LOCK_DIR)
            return True
        except FileExistsError:
            time.sleep(1)
        except Exception as e:
            log('lock error: ' + str(e))
            return False
    return False


def release_lock():
    try:
        os.rmdir(LOCK_DIR)
    except Exception:
        pass


def content_hash():
    """Hash the meaningful part of the backup; ignore exportedAt timestamp."""
    try:
        with io.open(TARGET, 'r', encoding='utf-8') as f:
            obj = json.load(f)
        if not isinstance(obj, dict) or 'banks' not in obj:
            return None, 'not a word bank backup'
        core = {'folders': obj.get('folders'),
                'banks': obj.get('banks'),
                'open': obj.get('open')}
        raw = json.dumps(core, sort_keys=True, ensure_ascii=False)
        return hashlib.sha256(raw.encode('utf-8')).hexdigest(), None
    except Exception as e:
        return None, str(e)


def load_state():
    try:
        with io.open(STATE_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    except Exception:
        return {}


def save_state(h, blocked=None):
    obj = {'hash': h, 'lastCheck': datetime.now().isoformat()}
    if blocked:
        obj['blockedHash'] = blocked
    try:
        with io.open(STATE_FILE, 'w', encoding='utf-8') as f:
            json.dump(obj, f, ensure_ascii=False)
    except Exception as e:
        log('state write failed: ' + str(e))


def do_upload(h):
    """Commit + pull --rebase + push the word bank backup only."""
    if not acquire_lock():
        log('upload lock busy (bat running?), will retry')
        return False, None
    try:
        rc, out = run_git(['add', '词库备份.json'])
        if rc:
            log('git add failed: ' + out.strip()[:300])
            return False, None

        # Nothing staged (bat may have just pushed it) -> skip commit.
        rc, _ = run_git(['diff', '--cached', '--quiet', '--', '词库备份.json'])
        if rc == 0:
            log('no staged change, nothing to push')
            return True, None

        rc, out = run_git(['commit', '-m', 'Auto-sync word bank backup'])
        if rc:
            log('git commit failed: ' + out.strip()[:300])
            return False, None

        rc, out = run_git(['pull', '--rebase', 'origin', 'main'])
        if rc:
            log('pull --rebase FAILED (conflict or offline): ' + out.strip()[:400])
            run_git(['rebase', '--abort'])  # restore a clean worktree
            return False, 'blocked'

        rc, out = run_git(['push', 'origin', 'main'])
        if rc:
            log('push FAILED: ' + out.strip()[:400])
            log('If credentials expired, double-click 一键上传.bat once to sign in.')
            return False, None

        log('upload OK - word bank backup pushed to GitHub')
        return True, None
    finally:
        release_lock()


def main():
    log('=== watcher started ===')
    time.sleep(5)  # let Windows finish starting up

    state = load_state()
    base = state.get('hash')
    blocked = state.get('blockedHash')

    # First run on a fresh install: record baseline, do NOT push old file.
    if not base:
        h, err = content_hash()
        if h:
            save_state(h)
            base = h
            log('baseline recorded, no push on startup')
        else:
            log('cannot read backup at startup: ' + str(err))

    last_seen = None
    stable_since = 0
    last_fail = 0

    while True:
        try:
            h, err = content_hash()
            if h is None:
                last_seen = None
                time.sleep(CHECK_INTERVAL)
                continue

            if h == blocked:
                time.sleep(CHECK_INTERVAL)  # needs manual fix, stop retrying
                continue

            if h == base:
                last_seen = None
                time.sleep(CHECK_INTERVAL)
                continue

            if h != last_seen:
                last_seen = h
                stable_since = time.time()
                time.sleep(CHECK_INTERVAL)
                continue

            if time.time() - stable_since < STABLE_SECONDS:
                time.sleep(CHECK_INTERVAL)
                continue

            if time.time() - last_fail < RETRY_SECONDS:
                time.sleep(CHECK_INTERVAL)
                continue

            log('backup changed, uploading...')
            ok, reason = do_upload(h)
            if ok:
                base = h
                blocked = None
                save_state(h)
                last_seen = None
                stable_since = 0
                log('state updated')
            else:
                last_fail = time.time()
                last_seen = None
                stable_since = 0
                if reason == 'blocked':
                    blocked = h
                    save_state(base, blocked=h)
                    log('BLOCKED: resolve conflict manually. Do NOT delete files.')
        except Exception:
            log('unexpected error:\n' + traceback.format_exc()[:600])
        time.sleep(CHECK_INTERVAL)


if __name__ == '__main__':
    main()
