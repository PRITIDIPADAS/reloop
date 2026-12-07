@echo off
cd /d "%~dp0"
echo Starting RE:LOOP at http://127.0.0.1:4173
start "RE:LOOP local server" cmd /k "python -m http.server 4173"
timeout /t 2 >nul
start "" http://127.0.0.1:4173
