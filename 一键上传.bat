@echo off
cd /d "%~dp0"

set "GITROOT=C:\Users\17718\.workbuddy\binaries\PortableGit\versions\1.3.0"
if not exist "%GITROOT%\cmd\git.exe" set "GITROOT=D:\Program Files\WorkBuddy\resources\vendor\PortableGit"
set "PATH=%GITROOT%\cmd;%GITROOT%\mingw64\bin;%PATH%"

set "LOCKDIR=%~dp0.workbuddy\upload.lock"

echo.
echo ==========================================
echo   LiZhong Teacher Kit - One-Click Upload
echo ==========================================
echo.
echo IMPORTANT: Keep this black window open until the upload finishes.
echo If an old 127.0.0.1 error tab is open in your browser, close it first.
echo Sign in to GitHub in the new browser window when it appears.
echo.

rem ---- wait for the background word-bank uploader to finish ----
set /a LOCKWAIT=0
:WAITLOCK
if not exist "%LOCKDIR%" goto GOTLOCK
if %LOCKWAIT% GEQ 30 goto LOCKTIMEOUT
echo Another upload is in progress, waiting...
ping -n 2 127.0.0.1 >nul
set /a LOCKWAIT+=2
goto WAITLOCK

:LOCKTIMEOUT
echo.
echo ==========================================
echo   BUSY - TRY AGAIN
echo ==========================================
echo The background uploader is still running.
echo Wait a minute and double-click this file again.
echo.
pause
exit /b 2

:GOTLOCK
mkdir "%LOCKDIR%" >nul 2>&1

echo Collecting local changes...
git add -A
git commit -m "Teacher kit update"
if errorlevel 1 echo Nothing new to commit.
echo.
echo Syncing with GitHub first (keeps links you edited on the website)...
git pull --rebase origin main
if errorlevel 1 goto PULLFAIL
echo.
echo Uploading to GitHub...
git push origin main
if errorlevel 1 goto FAIL

echo.
echo ==========================================
echo   UPLOAD DONE
echo ==========================================
echo Wait about 1 minute, then press Ctrl+F5 in your browser.
rmdir "%LOCKDIR%" >nul 2>&1
echo.
pause
exit /b 0

:FAIL
rmdir "%LOCKDIR%" >nul 2>&1
echo.
echo ==========================================
echo   UPLOAD FAILED
echo ==========================================
echo Possible causes:
echo   1. Sign in to GitHub in the browser window that pops up.
echo   2. If the repo changed online, run: git pull --rebase origin main
echo   3. Network problem - try again later.
echo.
pause
exit /b 1

:PULLFAIL
rmdir "%LOCKDIR%" >nul 2>&1
echo.
echo ==========================================
echo   SYNC FAILED
echo ==========================================
echo Your local changes could not be merged with the website.
echo Please contact support. Do NOT delete any files.
echo.
pause
exit /b 1
