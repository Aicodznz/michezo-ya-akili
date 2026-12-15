#!/bin/sh
# Inatuma folda hii kwenye GitHub. Hitaji: Git imewekwa, na hazina tupu umeshaitengeneza kwenye github.com
printf "Jina lako la GitHub: "; read U
printf "Jina la hazina (mfano michezo-ya-akili): "; read R
git init
git add .
git commit -m "Michezo ya Akili"
git branch -M main
git remote remove origin 2>/dev/null
git remote add origin "https://github.com/$U/$R.git"
git push -u origin main
