$ErrorActionPreference = 'Stop'
$src = 'C:\Users\DELL\AppData\Local\Temp\opencode\brand'

$map = [ordered]@{
  '#0f172a' = '#10201b'
  '#1e293b' = '#1b2b25'
  '#1e1b4b' = '#0f2a22'
  '#334155' = '#2e4038'
  '#475569' = '#4a5a52'
  '#64748b' = '#5f6f67'
  '#94a3b8' = '#8a9a92'
  '#e2e8f0' = '#dde5dc'
  '#f1f5f9' = '#eef2ea'
  '#f8fafc' = '#f7f9f4'
  '#eef1f6' = '#eceee7'
  '#eef2f6' = '#eceee7'
  '#4f46e5' = '#047857'
  '#4338ca' = '#065f46'
  '#6366f1' = '#10b981'
  '#818cf8' = '#6ee7b7'
  '#eef2ff' = '#e7f5ee'
  '#c7d2fe' = '#a7f3d0'
  '#a5b4fc' = '#6ee7b7'
  '#f5f7ff' = '#f0f8f2'
  '#3b82f6' = '#34d399'
  '#14b8a6' = '#f59e0b'
  '#0d9488' = '#d97706'
  '#5eead4' = '#fcd34d'
  '#ccfbf1' = '#fef3c7'
  '#f59e0b' = '#f43f5e'
  '#fbbf24' = '#fb7185'
  '#fef3c7' = '#ffe4e6'
  '#d97706' = '#e11d48'
  '#b45309' = '#be123c'
  '#0ea5e9' = '#8b5cf6'
  '#0284c7' = '#7c3aed'
  '#e0f2fe' = '#ede9fe'
  '#8b5cf6' = '#84cc16'
  '#f43f5e' = '#0ea5e9'
}

$words = [ordered]@{
  'Deep Navy'        = 'Pine Ink'
  'Electric Indigo'  = 'Evergreen'
  'Indigo Dark'      = 'Evergreen Dark'
  'Slate Ink'        = 'Deep Pine'
  'Muted Slate'      = 'Moss Grey'
  'Off-White'        = 'Paper'
  'Success Green'    = 'Success'
  'Teal'             = 'Honey'
  'Indigo'           = 'Emerald'
  'Amber'            = 'Coral'
}

$files = 'website-mockup.html','dashboard-ui-mockup.html','brand-board.html','logo-concepts.html','logo-light-dark-preview.html'

foreach ($f in $files) {
  $p = Join-Path $src $f
  $t = [IO.File]::ReadAllText($p)

  # Fonts: swap Google Fonts import + family names
  $t = [regex]::Replace($t, 'https://fonts\.googleapis\.com/css2\?[^''"]+', 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600;700&family=Sora:wght@500;600;700;800&display=swap')
  $t = $t.Replace('Plus Jakarta Sans', 'Sora').Replace('JetBrains Mono', 'IBM Plex Mono')
  $t = [regex]::Replace($t, '''Inter''', '''DM Sans''')

  # Colours: simultaneous hex swap through placeholders
  $i = 0
  foreach ($k in $map.Keys) { $t = [regex]::Replace($t, [regex]::Escape($k), "@@$i@@", 'IgnoreCase'); $i++ }
  $i = 0
  foreach ($k in $map.Keys) { $t = $t.Replace("@@$i@@", $map[$k]); $i++ }

  # Colour names in copy
  foreach ($k in $words.Keys) { $t = [regex]::Replace($t, [regex]::Escape($k), $words[$k]) }

  # Version labels
  $t = $t.Replace('brand v1.0', 'brand v2.0').Replace('Brand Style Guide · v1.0', 'Brand Style Guide · v2.0').Replace('Brand Style Guide · V1.0', 'Brand Style Guide · V2.0')

  [IO.File]::WriteAllText($p, $t, [Text.UTF8Encoding]::new($false))
  Write-Host "updated $f"
}
