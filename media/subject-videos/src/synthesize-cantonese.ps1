param(
  [string]$Text,
  [string]$OutputPath,
  [string]$ManifestPath,
  [string]$OutputDirectory
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$synthType = [Windows.Media.SpeechSynthesis.SpeechSynthesizer, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$streamType = [Windows.Media.SpeechSynthesis.SpeechSynthesisStream, Windows.Media.SpeechSynthesis, ContentType = WindowsRuntime]
$voice = $synthType::AllVoices | Where-Object { $_.Language -eq 'zh-HK' -and $_.DisplayName -eq 'Microsoft Tracy' } | Select-Object -First 1
if (-not $voice) { throw 'Microsoft Tracy zh-HK voice is unavailable.' }

$synth = New-Object $synthType
$synth.Voice = $voice
$asTask = [System.WindowsRuntimeSystemExtensions].GetMethods() |
  Where-Object { $_.Name -eq 'AsTask' -and $_.IsGenericMethodDefinition -and $_.GetParameters().Count -eq 1 } |
  Select-Object -First 1
$asTask = $asTask.MakeGenericMethod($streamType)

function Write-Speech([string]$Line, [string]$Path) {
  $operation = $synth.SynthesizeTextToStreamAsync($Line)
  $task = $asTask.Invoke($null, @($operation))
  $speechStream = $task.GetAwaiter().GetResult()
  $readStream = [System.IO.WindowsRuntimeStreamExtensions]::AsStreamForRead($speechStream)
  $file = [System.IO.File]::Create($Path)
  try { $readStream.CopyTo($file) }
  finally {
    $file.Dispose()
    $readStream.Dispose()
    $speechStream.Dispose()
  }
}

try {
  if ($ManifestPath) {
    if (-not $OutputDirectory) { throw 'OutputDirectory is required with ManifestPath.' }
    [void][System.IO.Directory]::CreateDirectory($OutputDirectory)
    $lessons = Get-Content -LiteralPath $ManifestPath -Raw -Encoding UTF8 | ConvertFrom-Json
    foreach ($lesson in $lessons.PSObject.Properties) {
      for ($index = 0; $index -lt $lesson.Value.segments.Count; $index++) {
        $path = Join-Path $OutputDirectory ('{0}-{1}.wav' -f $lesson.Name, $index)
        Write-Speech $lesson.Value.segments[$index] $path
        Write-Output $path
      }
    }
  } elseif ($Text -and $OutputPath) {
    Write-Speech $Text $OutputPath
    Write-Output $OutputPath
  } else {
    throw 'Provide either ManifestPath and OutputDirectory or Text and OutputPath.'
  }
} finally {
  $synth.Dispose()
}
