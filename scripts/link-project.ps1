# Link this repo to the hosted Supabase project (run once per machine).
# Prerequisites: npx supabase login
$ErrorActionPreference = "Stop"
Set-Location (Resolve-Path "$PSScriptRoot\..")
npx supabase link --project-ref iucxlokwmhtycucocmky
