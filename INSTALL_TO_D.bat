@echo off
setlocal
title Install BAC Algerie
echo.
echo ==========================================
echo   Installation vers D:\bac-algerie
echo ==========================================
echo.

if not exist D:\ (
  echo ERREUR: Le disque D: est introuvable.
  pause
  exit /b 1
)

set "SOURCE=%~dp0"
set "TARGET=D:\bac-algerie"

if not exist "%TARGET%" mkdir "%TARGET%"
xcopy "%SOURCE%*" "%TARGET%\" /E /I /H /Y /EXCLUDE:%SOURCE%exclude-install.txt

echo.
echo Installation terminee.
echo Projet: %TARGET%
echo Lancez ensuite D:\bac-algerie\START_SERVER.bat
echo.
pause
