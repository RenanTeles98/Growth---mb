
# Fix Backend Script for Growfy

Write-Host "🔄 Starting Backend Fix Process..." -ForegroundColor Cyan

# 1. Kill process on port 3001
$port = 3001
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue | Where-Object {$_.State -eq 'Listen'}
if ($process) {
    Write-Host "⚠️ Found process likely locking port $port (PID: $($process.OwningProcess))" -ForegroundColor Yellow
    Stop-Process -Id $process.OwningProcess -Force -ErrorAction SilentlyContinue
    Write-Host "✅ Process killed." -ForegroundColor Green
} else {
    Write-Host "ℹ️ Port $port seems free." -ForegroundColor Gray
}

# Kill any stray node processes just in case
Write-Host "🧹 Cleaning up Node.js processes..." -ForegroundColor Cyan
Stop-Process -Name "node" -Force -ErrorAction SilentlyContinue

# 2. Prisma Generate
Write-Host "🛠️ Generating Prisma Client..." -ForegroundColor Cyan
try {
    npx prisma generate
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Prisma Generate Success!" -ForegroundColor Green
    } else {
        Write-Host "❌ Prisma Generate Failed!" -ForegroundColor Red
        exit
    }
} catch {
    Write-Host "❌ Error running Prisma Generate" -ForegroundColor Red
    exit
}

# 3. Prisma DB Push
Write-Host "💾 Syncing Database Schema..." -ForegroundColor Cyan
try {
    npx prisma db push
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Database Synced!" -ForegroundColor Green
    } else {
        Write-Host "❌ Database Sync Failed!" -ForegroundColor Red
        exit
    }
} catch {
    Write-Host "❌ Error running DB Push" -ForegroundColor Red
    exit
}

Write-Host "`n✨ ALL DONE! You can now run 'npm run start:dev'" -ForegroundColor Green
Write-Host "👉 Please allow 5-10 seconds before starting the server." -ForegroundColor Yellow
