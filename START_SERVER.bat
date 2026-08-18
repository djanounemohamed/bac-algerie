@echo off
title BAC Algerie Local Server
cd /d D:\bac-algerie
echo.
echo ==========================================
echo   BAC Algerie - Local Server
echo ==========================================
echo.
echo Opening http://localhost:8000
start "" http://localhost:8000
py -m http.server 8000
if errorlevel 1 python -m http.server 8000
pause
