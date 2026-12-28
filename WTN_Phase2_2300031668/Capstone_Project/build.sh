#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p build
javac --release 17 -encoding UTF-8 -d build Backend/*.java
jar --create --file OrbitLMS.jar --main-class Orbit -C build . -C Frontend .
