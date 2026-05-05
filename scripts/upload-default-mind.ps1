# Upload assets/target/default.mind to Storage bucket "mind" as "default.mind".
# Prerequisites: public bucket "mind", Storage INSERT policy for anon (see migration).
# Usage:
#   $env:SUPABASE_ANON_KEY = "your_anon_key"; .\scripts\upload-default-mind.ps1
param(
  [string]$SupabaseUrl = "https://iucxlokwmhtycucocmky.supabase.co",
  [string]$FilePath = ""
)

$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path "$PSScriptRoot\..")

if (-not $env:SUPABASE_ANON_KEY) {
  Write-Error "Set SUPABASE_ANON_KEY (Settings → API → anon public)."
  exit 1
}

if (-not $FilePath) {
  $FilePath = Join-Path $PWD "assets\target\default.mind"
}
if (-not (Test-Path $FilePath)) {
  Write-Error "Missing file: $FilePath"
  exit 1
}

$uploadUrl = "$SupabaseUrl/storage/v1/object/mind/default.mind"
$headers = @{
  "Authorization" = "Bearer $($env:SUPABASE_ANON_KEY)"
  "apikey"        = $env:SUPABASE_ANON_KEY
  "x-upsert"      = "true"
}

Write-Host "Uploading to $uploadUrl ..."
Invoke-RestMethod -Uri $uploadUrl -Method Post -Headers $headers -InFile $FilePath -ContentType "application/octet-stream"
Write-Host "Done. Public URL:"
Write-Host "$SupabaseUrl/storage/v1/object/public/mind/default.mind"
