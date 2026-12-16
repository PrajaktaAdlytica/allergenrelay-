#!/bin/sh
set -eu
mkdir -p public
cp source/index.html source/signin.html source/brand/favicon.ico source/brand/favicon.svg public/
cp source/brand/favicon-180.png public/apple-touch-icon.png
