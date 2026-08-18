$Root = "D:\bac-algerie"

$Streams = @(
  "experimental-sciences",
  "mathematics",
  "technical-mathematics",
  "management-economics",
  "literature-philosophy",
  "foreign-languages",
  "arts",
  "legacy"
)

$Subjects = @(
  "arabic","mathematics","french","english","physics","natural-sciences",
  "history-geography","islamic","philosophy","tamazight","technology",
  "civil-engineering","electrical-engineering","mechanical-engineering",
  "process-engineering","economics","accounting","law","third-language","arts"
)

New-Item -ItemType Directory -Force -Path $Root | Out-Null
foreach ($Folder in @("css","js","data","exams","corrections")) {
  New-Item -ItemType Directory -Force -Path (Join-Path $Root $Folder) | Out-Null
}

foreach ($Year in 2000..2026) {
  foreach ($Stream in $Streams) {
    foreach ($Subject in $Subjects) {
      New-Item -ItemType Directory -Force -Path "$Root\exams\$Year\$Stream\$Subject" | Out-Null
      New-Item -ItemType Directory -Force -Path "$Root\corrections\$Year\$Stream\$Subject" | Out-Null
    }
  }
}

Write-Host ""
Write-Host "Structure creee avec succes dans D:\bac-algerie" -ForegroundColor Green
Write-Host "Annees: 2000 a 2026"
Pause
