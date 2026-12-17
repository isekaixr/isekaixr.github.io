@echo off
setlocal
set "PORT=8765"
where py >nul 2>nul && (set "PY=py") || (set "PY=python")
start "Isekaï XR - serveur local" /min %PY% -m http.server %PORT% --bind 127.0.0.1 --directory "%~dp0"
timeout /t 1 /nobreak >nul
start "" "http://127.0.0.1:%PORT%/index.html"
endlocal
