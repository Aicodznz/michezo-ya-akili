@echo off
REM Inatuma folda hii kwenye GitHub. Hitaji: Git imewekwa, na hazina tupu umeshaitengeneza kwenye github.com
set /p U=Jina lako la GitHub: 
set /p R=Jina la hazina (mfano michezo-ya-akili): 
git init
git add .
git commit -m "Michezo ya Akili"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/%U%/%R%.git
git push -u origin main
pause
