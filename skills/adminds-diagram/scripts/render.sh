#!/bin/zsh
# 사용: render.sh <도식.html 절대 경로> <check.js가 알려 준 높이> <출력.png>
# 폭 720을 2배(1440 픽셀)로 뽑는다.
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars \
  --allow-file-access-from-files --force-device-scale-factor=2 --window-size=720,"$2" \
  --screenshot="$3" "file://$1" 2>/dev/null
