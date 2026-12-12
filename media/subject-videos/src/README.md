# 原創學科短片製作來源

七段短片由 `lessons.json` 的粵語腳本、`render.py` 的課題圖解和 Windows `Microsoft Tracy`（`zh-HK`）語音製成。數字均來自網站相應的中學入門例題；金融例子在畫面及旁白標明假設。

在裝有香港粵語語音、Pillow 及 FFmpeg 的 Windows 電腦上重建：

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File media/subject-videos/src/synthesize-cantonese.ps1 -ManifestPath media/subject-videos/src/lessons.json -OutputDirectory media/subject-videos/src/audio
py media/subject-videos/src/render.py
```

每段輸出 MP4、WebVTT 字幕、純文字稿和 JPEG 封面。字幕以每句實際語音長度排時；原始 WAV 保存在被 Git 忽略的 `src/audio/`，可從腳本重新合成。片中的藍白圖解是示意圖，並非設備構造或操作規程。
