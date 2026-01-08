Write-Host "========================================" -ForegroundColor Cyan
Write-Host "正在启动临时分享服务..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "开发服务器地址: http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "正在生成公网链接，请稍候..." -ForegroundColor Yellow
Write-Host ""
npx localtunnel --port 3000
npm run dev

