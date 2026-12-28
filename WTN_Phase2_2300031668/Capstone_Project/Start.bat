@echo off
cd /d "%~dp0"
java -jar OrbitLMS.jar %*
if errorlevel 1 echo Check Java 17 or newer is installed and the ports are free.
pause
