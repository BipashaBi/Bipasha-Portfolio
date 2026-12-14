@echo off
cd /d "%~dp0"

echo Building portfolio...
py -3 -X utf8 build-pages.py

if errorlevel 1 (
    echo Build failed.
    pause
    exit /b 1
)

echo Deploying to Cloudflare Pages...
call npx wrangler@4 pages deploy --branch=main --commit-dirty=true

if errorlevel 1 (
    echo Deployment failed.
    pause
    exit /b 1
)

echo Portfolio deployed successfully!
echo https://bipasha-biswas.pages.dev/

pause