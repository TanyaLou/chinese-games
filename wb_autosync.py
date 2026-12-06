# -*- coding: utf-8 -*-
"""
LiZhong auto-upload watcher.

Watches two files in this folder:
  1. 词库备份.json  - exported from the teacher page
  2. links.js       - written by the weekly Google-Sheet sync task

When either changes, this watcher commits and pushes it to GitHub
automatically - no need to double-click 一键上传.bat.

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

# name -> (kind, commit message)
TARGETS = {
    '词库备份.json': ('wordbank', 'Auto-sync word bank backup'),
    'links.js':      ('text',    'Auto-sync links.js'),
}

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


def content_hash(name, kind):
    """Hash meaningful content. Ignore exportedAt timestamp and line endings."""
    path = os.path.join(ROOT, name)
    try:
        with io.open(path, 'r', encoding='utf-8') as f:
            text = f.read()
        if kind == 'wordbank':
            obj = json.loads(text)
            if not isinstance(obj, dict) or 'banks' not in obj:
                return None, 'not a word bank backup'
            core = {'folders': obj.get('folders'),
                    'banks': obj.get('banks'),
                    'open': obj.get('open')}
            raw = json.dumps(core, sort_keys=True, ensure_ascii=False)
        else:  # text file such as links.js - normalize line endings
            raw = text.replace('\r\n', '\n').replace('\r', '\n')
        return hashlib.sha256(raw.encode('utf-8')).hexdigest(), None
    except Exception as e:
        return None, str(e)


def load_state():
    """State format: {files:{name:hash}, blocked:{name:hash}}.
    Also understands the old single-hash format from v36."""
    try:
        with io.open(STATE_FILE, 'r', encoding='utf-8') as f:
            st = json.load(f)
        if 'files' not in st and 'hash' in st:  # migrate old format
            st = {'files': {'词库备份.json': st['hash']},
                  'blocked': ({'词库备份.json': st['blockedHash']}
                              if st.get('blockedHash') else {})}
        st.setdefault('files', {})
        st.setdefault('blocked', {})
        return st
    except Exception:
        return {'files': {}, 'blocked': {}}


def save_state(files, blocked):
    obj = {'files': files, 'blocked': blocked,
           'lastCheck': datetime.now().isoformat()}
    try:
        with io.open(STATE_FILE, 'w', encoding='utf-8') as f:
            json.dump(obj, f, ensure_ascii=False)
    except Exception as e:
        log('state write failed: ' + str(e))


def do_upload(changed):
    """changed: dict of name -> hash. One commit + one push for all."""
    if not acquire_lock():
        log('upload lock busy (bat running?), will retry')
        return False, None
    try:
        names = list(changed.keys())
        for name in names:
            rc, out = run_git(['add', name])
            if rc:
                log('git add failed for ' + name + ': ' + out.strip()[:300])
                return False, None

        # Nothing staged (bat may have just pushed) -> skip commit.
        staged = False
        for name in names:
            rc, _ = run_git(['diff', '--cached', '--quiet', '--', name])
            if rc != 0:
                staged = True
                break
        if not staged:
            log('no staged change, nothing to push')
            return True, None

        # One commit per kind, so a links.js change and a word-bank change
        # both get a clear history entry.
        for name in names:
            msg = TARGETS[name][1]
            rc, out = run_git(['commit', '-m', msg, '--', name])
            if rc:
                log('git commit failed for ' + name + ': ' + out.strip()[:300])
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

        log('upload OK - pushed to GitHub: ' + ', '.join(names))
        return True, None
    finally:
        release_lock()


def main():
    log('=== watcher started (wordbank + links.js) ===')
    time.sleep(5)  # let Windows finish starting up

    st = load_state()
    bases = dict(st['files'])
    blocked = dict(st['blocked'])

    # First run on a fresh install: record baseline, do NOT push old files.
    for name, (kind, _) in TARGETS.items():
        if name not in bases:
            h, err = content_hash(name, kind)
            if h:
                bases[name] = h
                log('baseline recorded for ' + name + ', no push on startup')
            else:
                log('cannot read ' + name + ' at startup: ' + str(err))
    save_state(bases, blocked)

    last_seen = {}
    stable_since = {}
    last_fail = 0

    while True:
        try:
            changed = {}
            for name, (kind, _) in TARGETS.items():
                h, err = content_hash(name, kind)
                if h is None:
                    continue
                if h == blocked.get(name):
                    continue  # needs manual fix, stop retrying
                if h == bases.get(name):
                    last_seen.pop(name, None)
                    continue
                if last_seen.get(name) != h:
                    last_seen[name] = h
                    stable_since[name] = time.time()
                    continue
                if time.time() - stable_since.get(name, 0) < STABLE_SECONDS:
                    continue
                changed[name] = h

            if changed and time.time() - last_fail >= RETRY_SECONDS:
                log('change detected: ' + ', '.join(changed.keys()))
                ok, reason = do_upload(changed)
                if ok:
                    for name, h in changed.items():
                        bases[name] = h
                        blocked.pop(name, None)
                        last_seen.pop(name, None)
                        stable_since.pop(name, None)
                    save_state(bases, blocked)
                    log('state updated')
                else:
                    last_fail = time.time()
                    for name in changed:
                        last_seen.pop(name, None)
                        stable_since.pop(name, None)
                    if reason == 'blocked':
                        for name, h in changed.items():
                            blocked[name] = h
                        save_state(bases, blocked)
                        log('BLOCKED: resolve conflict manually. Do NOT delete files.')
        except Exception:
            log('unexpected error:\n' + traceback.format_exc()[:600])
        time.sleep(CHECK_INTERVAL)


if __name__ == '__main__':
    main()
