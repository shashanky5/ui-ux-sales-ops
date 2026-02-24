@echo off
REM Initialize Git repository and push to GitHub

echo Initializing Git repository...
git init

echo Adding remote origin...
git remote add origin https://github.com/shashanky5/ui-ux-sales-ops.git

echo Adding all files...
git add .

echo Committing changes...
git commit -m "Standardized navigation and added premium mirror effect to User portal"

echo Pushing to GitHub...
git push -u origin main

echo.
echo Done! Code pushed to GitHub successfully.
pause
