@echo off
cd /d "%~dp0"

set "GITROOT=C:\Users\17718\.workbuddy\binaries\PortableGit\versions\1.3.0"
if not exist "%GITROOT%\cmd\git.exe" set "GITROOT=D:\Program Files\WorkBuddy\resources\vendor\PortableGit"
set "PATH=%GITROOT%\cmd;%GITROOT%\mingw64\bin;%PATH%"

echo.
echo ==========================================
echo   LiZhong Teacher Kit - One-Click Upload
echo ==========================================
echo.
echo IMPORTANT: Keep this black window open until the upload finishes.
echo If an old 127.0.0.1 error tab is open in your browser, close it first.
echo Sign in to GitHub in the new browser window when it appears.
echo.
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
echo.
pause
exit /b 0

:FAIL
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
echo.
echo ==========================================
echo   SYNC FAILED
echo ==========================================
echo Your local changes could not be merged with the website.
echo Please contact support. Do NOT delete any files.
echo.
pause
exit /b 1
