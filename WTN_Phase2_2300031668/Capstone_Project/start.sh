#!/bin/sh
cd "$(dirname "$0")"
exec java -jar OrbitLMS.jar "$@"
