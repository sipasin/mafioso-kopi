# ==============================================================================
# MAFIOSO KOPI - AUTOMATED POSTGRESQL BACKUP SCRIPT
# ==============================================================================

param (
    [string]$DbName = "mafioso_kopi",
    [string]$DbUser = "postgres",
    [string]$DbHost = "127.0.0.1",
    [string]$DbPort = "5432",
    [string]$BackupDir = "c:\Users\User\mafioso-kopi\backups",
    [int]$RetentionDays = 30
)

# Ensure backup directory exists
if (-not (Test-Path -Path $BackupDir)) {
    New-Item -ItemType Directory -Path $BackupDir | Out-Null
}

$Timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$BackupFile = Join-Path -Path $BackupDir -ChildPath "$($DbName)_backup_$Timestamp.sql"

Write-Host "[*] Starting PostgreSQL Backup for '$DbName'..." -ForegroundColor Cyan

# Locate pg_dump executable
$PgDumpPath = "C:\Program Files\PostgreSQL\18\bin\pg_dump.exe"
if (-not (Test-Path $PgDumpPath)) {
    $PgDumpPath = (Get-Command pg_dump -ErrorAction SilentlyContinue).Source
}

if (-not $PgDumpPath) {
    Write-Error "pg_dump.exe not found! Please check PostgreSQL installation."
    exit 1
}

# Run pg_dump
& $PgDumpPath -h $DbHost -p $DbPort -U $DbUser -F p -b -v -f $BackupFile $DbName 2>&1

if ($LASTEXITCODE -eq 0) {
    Write-Host "[+] Backup completed successfully: $BackupFile" -ForegroundColor Green
} else {
    Write-Host "[-] Backup failed with exit code $LASTEXITCODE" -ForegroundColor Red
}

# Cleanup backups older than RetentionDays
Write-Host "[*] Cleaning up backups older than $RetentionDays days..." -ForegroundColor Yellow
Get-ChildItem -Path $BackupDir -Filter "$($DbName)_backup_*.sql" | 
    Where-CreationTime -lt (Get-Date).AddDays(-$RetentionDays) | 
    Remove-Item -Force

Write-Host "[+] Backup process finished." -ForegroundColor Green
