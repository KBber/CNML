@echo off
setlocal
pushd "%~dp0.." || exit /b 1
if not exist "index.html" exit /b 2
python -m http.server 8000 --bind 127.0.0.1 || exit /b 1
popd
exit /b 0
