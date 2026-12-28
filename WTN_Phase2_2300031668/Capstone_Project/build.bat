@echo off
cd /d "%~dp0"
if not exist build mkdir build
javac --release 17 -encoding UTF-8 -d build Backend\*.java || exit /b 1
jar --create --file OrbitLMS.jar --main-class Orbit -C build . -C Frontend .
