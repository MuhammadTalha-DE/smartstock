# SmartStock - Auto Setup for D:\DB-Lab\smartstock with custom Postgres path D:\sqlnew
param([string]$Password = "Talha1234#")

$psql = "D:\sqlnew\bin\psql.exe"

if (-not (Test-Path $psql)) {
    Write-Host "psql.exe not found at $psql" -ForegroundColor Red
    exit 1
}

Write-Host "Using psql: $psql" -ForegroundColor Green

if (-not $Password) {
    $sec = Read-Host "Enter your Postgres password (user: postgres)" -AsSecureString
    $Password = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto([System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
}

$env:PGPASSWORD = $Password
Set-Location "D:\DB-Lab\smartstock"

Write-Host "`n[1/4] Creating database smartstock (if not exists)..." -ForegroundColor Cyan
& $psql -h localhost -p 5432 -U postgres -c "CREATE DATABASE smartstock;"

Write-Host "`n[2/4] Loading schema: database\schema.sql" -ForegroundColor Cyan
& $psql -h localhost -p 5432 -U postgres -d smartstock -f database\schema.sql
if ($LASTEXITCODE -eq 0) { Write-Host "Schema OK" -ForegroundColor Green } else { Write-Host "Schema FAILED" -ForegroundColor Red }

Write-Host "`n[3/4] Loading seed: database\seed.sql" -ForegroundColor Cyan
& $psql -h localhost -p 5432 -U postgres -d smartstock -f database\seed.sql
if ($LASTEXITCODE -eq 0) { Write-Host "Seed OK" -ForegroundColor Green } else { Write-Host "Seed FAILED" -ForegroundColor Red }

Write-Host "`n[4/4] Verifying..." -ForegroundColor Cyan
& $psql -h localhost -p 5432 -U postgres -d smartstock -A -t -c "SELECT 'products' AS t, COUNT(*) FROM products UNION ALL SELECT 'suppliers', COUNT(*) FROM suppliers UNION ALL SELECT 'customers', COUNT(*) FROM customers;"

Remove-Item Env:PGPASSWORD
Write-Host "`nDone!" -ForegroundColor Green
