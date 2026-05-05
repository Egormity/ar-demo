# Push migrations to the linked remote project (needs supabase login), OR use --db-url.
# Usage:
#   .\scripts\db-push.ps1
#   $env:SUPABASE_DB_PASSWORD = "your-db-password"; .\scripts\db-push.ps1 -UseDbUrl
param(
  [switch]$UseDbUrl,
  [string]$ProjectRef = "iucxlokwmhtycucocmky"
)

$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path "$PSScriptRoot\..")

if ($UseDbUrl) {
  if (-not $env:SUPABASE_DB_PASSWORD) {
    Write-Error "Set SUPABASE_DB_PASSWORD to your database password (Dashboard: Project Settings → Database)."
    exit 1
  }
  $enc = [uri]::EscapeDataString($env:SUPABASE_DB_PASSWORD)
  $dbUrl = "postgresql://postgres:${enc}@db.${ProjectRef}.supabase.co:5432/postgres"
  npx supabase db push --db-url $dbUrl --yes
  exit $LASTEXITCODE
}

npx supabase db push --linked --yes
