# 原創學科短片製作來源

七段短片由 `lessons.json` 的粵語腳本、`render.py` 的課題圖解和 Windows `Microsoft Tracy`（`zh-HK`）語音製成。數字均來自網站相應的中學入門例題；金融例子在畫面及旁白標明假設。

在裝有香港粵語語音、Pillow 及 FFmpeg 的 Windows 電腦上重建：

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File media/subject-videos/src/synthesize-cantonese.ps1 -ManifestPath media/subject-videos/src/lessons.json -OutputDirectory media/subject-videos/src/audio
py media/subject-videos/src/render.py
```

每段輸出 MP4、WebVTT 字幕、純文字稿和 JPEG 封面。字幕以每句實際語音長度排時；原始 WAV 保存在被 Git 忽略的 `src/audio/`，可從腳本重新合成。片中的藍白圖解是示意圖，並非設備構造或操作規程。

其餘 518 節影片由 `scripts/build-subject-video-intros.cjs` 讀取每節現有解說、例子、問題及圖解資料，產生粵語腳本；已配有影片的 37 節會跳過。重建新增短片：

```powershell
node scripts/build-subject-video-intros.cjs
powershell.exe -NoProfile -ExecutionPolicy Bypass -File media/subject-videos/src/synthesize-cantonese.ps1 -ManifestPath media/subject-videos/src/extended-lessons.json -OutputDirectory media/subject-videos/src/audio
py media/subject-videos/src/render.py media/subject-videos/src/extended-lessons.json
node scripts/build-subject-video-intros.cjs --records
```

新增短片沿用相同粵語聲線、MP4、逐句 WebVTT、文字稿和封面格式；圖解依每課的流程、比較、組成或數值資料繪製。網站按課節載入影片記錄，播放器按下播放後才請求 MP4。
