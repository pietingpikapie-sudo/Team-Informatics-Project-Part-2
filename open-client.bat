@echo off
REM Open the app directly in the default browser without starting a server (client only).
cd /d "%~dp0"
start "" "index.html"
