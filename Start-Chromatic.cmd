@echo off
setlocal
cd /d "%~dp0"
where node.exe >nul 2>&1
if errorlevel 1 (
  echo Please use Node.js 22 or newer.
  pause
  exit /b 1
)
node.exe "%~dp0launch-chromatic.mjs" %*
if errorlevel 1 pause
