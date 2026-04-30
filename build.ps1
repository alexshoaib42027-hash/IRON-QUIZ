$base = "C:\Users\Motion View\.gemini\antigravity\scratch\got-quiz-app"
$css = Get-Content "$base\css\style.css" -Raw
$qs = Get-Content "$base\js\questions.js" -Raw
$audio = Get-Content "$base\js\audio.js" -Raw
$app = Get-Content "$base\js\app.js" -Raw
$html = Get-Content "$base\index.html" -Raw

$html = $html.Replace('<link rel="stylesheet" href="css/style.css">', "<style>`n$css`n</style>")
$html = $html.Replace('<script src="js/questions.js"></script>', "<script>`n$qs`n</script>")
$html = $html.Replace('<script src="js/audio.js"></script>', "<script>`n$audio`n</script>")
$html = $html.Replace('<script src="js/app.js"></script>', "<script>`n$app`n</script>")

[System.IO.File]::WriteAllText("$base\the-iron-quiz.html", $html, [System.Text.Encoding]::UTF8)
Write-Host "Built: the-iron-quiz.html"
