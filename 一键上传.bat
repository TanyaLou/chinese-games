@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo.
echo ==========================================
echo   LiZhong 备课台 - 一键上传
echo ==========================================
echo.
echo 重要：黑色窗口在上传完成前请勿关闭。
echo 如果浏览器里有旧的 127.0.0.1 报错页，先关掉它，本次请在新弹出的页面登录。
echo.
echo 正在收集本机改动...
git add -A
git commit -m "备课台更新 %date% %time%"
if errorlevel 1 echo 没有新的改动，直接检查线上状态。
echo.
echo 正在上传到 GitHub...
git push origin main
if errorlevel 1 goto FAIL

echo.
echo ==========================================
echo   上传成功
echo ==========================================
echo 约 1 分钟后打开网页，按 Ctrl+F5 强制刷新即可看到新版。
echo 如果浏览器弹出 GitHub 登录窗口，请登录一次，下次就不用再输了。
echo.
pause
exit /b 0

:FAIL
echo.
echo ==========================================
echo   上传失败
echo ==========================================
echo 常见原因：
echo   1. 首次使用需要在弹出的浏览器窗口登录 GitHub（只需一次）
echo   2. 线上有别人更新的文件，需要先拉取：git pull --rebase origin main
echo   3. 网络不通，稍后重试
echo.
pause
exit /b 1
