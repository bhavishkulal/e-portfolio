@echo off
cd /d "d:\C Programming\e-portfolio-1"
echo === Setting remote URL ===
git remote set-url origin https://github.com/bhavishkulal/e-portfolio.git
echo === Adding all files ===
git add .
echo === Committing ===
git commit -m "Fresh portfolio website for Bhavish Bellare"
echo === Pushing to GitHub ===
git push origin main
echo === Done ===
pause
