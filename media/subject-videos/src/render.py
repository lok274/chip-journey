"""Render seven reusable, topic-specific diagram films from lessons.json.

Requires Pillow and FFmpeg. The zh-HK WAV phrases are made by
synthesize-cantonese.ps1 before this script runs.
"""

from __future__ import annotations

import json
import math
import subprocess
import tempfile
import wave
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parent
OUT = ROOT.parent
DATA = json.loads((ROOT / "lessons.json").read_text(encoding="utf-8"))
FONT_DIR = Path("C:/Windows/Fonts")
FONT = FONT_DIR / "NotoSansHK-VF.ttf"
WIDTH, HEIGHT, FPS = 1280, 720, 20
NAVY = "#18263B"
BLUE = "#2563EB"
TEAL = "#138A80"
GOLD = "#F3B74F"
PALE = "#EDF5FF"
WHITE = "#FFFFFF"
LINE = "#BED1EA"
MUTED = "#5C6E86"
RED = "#C24B5C"

FONTS = {}
for size in range(18, 55):
    font = ImageFont.truetype(str(FONT), size)
    font.set_variation_by_axes([600])
    FONTS[size] = font


def smooth(a: float) -> float:
    a = max(0.0, min(1.0, a))
    return a * a * (3 - 2 * a)


def text(draw: ImageDraw.ImageDraw, xy: tuple[int, int], value: str, size=30, fill=NAVY, anchor=None):
    draw.text(xy, value, font=FONTS[size], fill=fill, anchor=anchor)


def box(draw, xy, fill=WHITE, outline=LINE, radius=22, width=3):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def pill(draw, x, y, label, fill=PALE, ink=BLUE, w=170):
    box(draw, (x, y, x + w, y + 48), fill=fill, outline=fill, radius=24, width=1)
    text(draw, (x + w // 2, y + 24), label, 22, ink, "mm")


def arrow(draw, x1, y1, x2, y2, color=BLUE, width=7, progress=1.0):
    end_x = x1 + (x2 - x1) * max(0, min(1, progress))
    end_y = y1 + (y2 - y1) * max(0, min(1, progress))
    draw.line((x1, y1, end_x, end_y), fill=color, width=width)
    if progress > .96:
        angle = math.atan2(y2 - y1, x2 - x1)
        left = (x2 - 18 * math.cos(angle - .55), y2 - 18 * math.sin(angle - .55))
        right = (x2 - 18 * math.cos(angle + .55), y2 - 18 * math.sin(angle + .55))
        draw.polygon([(x2, y2), left, right], fill=color)


def dot(draw, x, y, color=BLUE, r=10):
    draw.ellipse((x-r, y-r, x+r, y+r), fill=color)


def moving_dot(draw, x1, y1, x2, y2, p, color=BLUE, r=10):
    q = (p * 1.6) % 1
    dot(draw, x1 + (x2-x1)*q, y1 + (y2-y1)*q, color, r)


def diagram_software(d, stage, p):
    xs = [156, 505, 855]
    labels = [("輸入", "2"), ("運算", "+ 3"), ("輸出", "5")]
    for i, (label, value) in enumerate(labels):
        active = stage >= i - 1
        border = BLUE if active else LINE
        box(d, (xs[i], 290, xs[i]+265, 465), fill=PALE if active else WHITE, outline=border)
        text(d, (xs[i]+132, 324), label, 25, MUTED, "mm")
        text(d, (xs[i]+132, 397), value, 54, NAVY if active else MUTED, "mm")
        if i < 2:
            arrow(d, xs[i]+275, 377, xs[i+1]-18, 377, BLUE, progress=smooth(p*2) if stage == i+1 else 1)
            if stage >= i+1: moving_dot(d, xs[i]+278, 377, xs[i+1]-25, 377, p, GOLD)
    messages = ["你輸入一個數，程式先收下它。", "指令按順序：讀入 → 加三 → 顯示。", "前一步的結果交給下一步。", "沿箭嘴追蹤：二 → 五。"]
    text(d, (640, 516), messages[stage], 25, TEAL, "mm")


def diagram_chip(d, stage, p):
    labels = [("導體", 278), ("絕緣體", 372), ("半導體", 466)]
    for name, y in labels:
        box(d, (190, y-34, 1060, y+35), fill=PALE if name == "半導體" else WHITE, outline=BLUE if name == "半導體" else LINE, radius=18)
        text(d, (124, y), name, 25, NAVY, "mm")
        if name == "導體":
            arrow(d, 245, y, 1015, y, BLUE, width=5)
            for k in range(3): moving_dot(d, 300+190*k, y, 450+190*k, y, p, BLUE, 8)
        elif name == "絕緣體":
            arrow(d, 245, y, 550, y, RED, width=5)
            d.line((572, y-20, 572, y+20), fill=RED, width=10)
        elif stage >= 2:
            arrow(d, 245, y, 1015, y, TEAL, width=3)
            d.line((572, y-29, 572, y-10), fill=TEAL, width=8)
            moving_dot(d, 320, y, 930, y, p, TEAL, 8)
        else:
            arrow(d, 245, y, 550, y, TEAL, width=3)
            d.line((572, y-20, 572, y+20), fill=TEAL, width=8)
    if stage >= 2:
        pill(d, 768, 406, "調整條件", fill="#D9F4F1", ink=TEAL, w=175)
    status = ["晶片要控制電流經過邊條路。", "材料對電荷移動嘅阻礙唔同。", "半導體的導電情況可以調整。", "關鍵係控制，而唔係將材料混埋。"]
    text(d, (640, 538), status[stage], 25, TEAL, "mm")


def solar_panel(d, x, y):
    d.polygon([(x+12,y), (x+205,y), (x+185,y+130), (x-10,y+130)], fill="#3B7FB7", outline=NAVY)
    for v in range(1, 4):
        xx=x+12+v*47
        d.line((xx,y+3,xx-20,y+127), fill="#A5DCFF", width=4)
    for v in range(1, 3): d.line((x+6,y+v*42,x+198,y+v*42), fill="#A5DCFF", width=4)
    text(d, (x+95,y+153), "光伏板", 25, NAVY, "mm")


def diagram_solar(d, stage, p):
    d.ellipse((150,245,260,355), fill=GOLD)
    text(d, (204,373), "陽光", 25, NAVY, "mm")
    solar_panel(d, 370, 310)
    box(d, (704,322,858,444), fill=PALE, outline=BLUE)
    text(d, (781,384), "逆變器", 28, NAVY, "mm")
    d.polygon([(968,343),(1060,285),(1152,343)], fill="#9BB9DC", outline=NAVY)
    box(d, (983,344,1138,448), fill="#DDF4EE", outline=NAVY, radius=4)
    box(d, (1043,385,1090,448), fill=WHITE, outline=LINE, radius=3)
    text(d, (1062,477), "屋企", 25, NAVY, "mm")
    for j in range(3 if stage != 3 else 1):
        xx=242+30*j
        arrow(d, xx, 295, 363+20*j, 346, GOLD, width=5, progress=smooth(p*2))
    arrow(d, 581, 379, 690, 379, BLUE, progress=1)
    arrow(d, 860, 379, 962, 379, TEAL, progress=1)
    if stage >= 1: moving_dot(d, 590, 379, 683, 379, p, BLUE, 9)
    if stage >= 2: moving_dot(d, 867, 379, 949, 379, p, TEAL, 9)
    if stage == 3:
        d.ellipse((226,237,319,289), fill="#CCD9E8")
        d.ellipse((268,226,357,282), fill="#CCD9E8")
    text(d, (634, 516), ["屋頂收光，電力送到屋企。", "部分光能轉成直流電。", "逆變器將直流電變成交流電。", "遮蔭令入射光減少，輸出可能下降。 "][stage], 25, TEAL, "mm")


def diagram_ev(d, stage, p):
    box(d, (160, 303, 382, 464), fill="#DFECFB", outline=BLUE)
    box(d, (405, 303, 655, 464), fill=WHITE, outline=LINE)
    box(d, (679, 303, 901, 464), fill="#DFF4EE", outline=TEAL)
    text(d, (271, 388), "負極 −", 32, NAVY, "mm")
    text(d, (530, 388), "電解質", 32, NAVY, "mm")
    text(d, (790, 388), "正極 +", 32, NAVY, "mm")
    for i in range(2):
        x=360 + ((p*1.5 + i/3)%1)*350
        dot(d, x, 333+102*i, TEAL, 10)
    arrow(d, 380, 485, 886, 485, TEAL, progress=1)
    text(d, (640, 512), "鋰離子 → 電池內部", 25, TEAL, "mm")
    if stage >= 2:
        d.line((271,301,271,244,993,244), fill=BLUE, width=7, joint="curve")
        d.line((1097,244,1144,244,1144,291,790,291,790,302), fill=BLUE, width=7, joint="curve")
        for i in range(3): moving_dot(d, 310+i*205, 244, 475+i*205, 244, p, BLUE, 8)
        d.ellipse((997,200,1093,288), fill=WHITE, outline=BLUE, width=7)
        text(d, (1045,244), "馬達", 22, NAVY, "mm")
        text(d, (645, 283), "電子 → 外部電路", 25, BLUE, "mm")
    if stage == 0: text(d, (1052, 403), "放電中", 25, MUTED, "mm")
    if stage == 3: pill(d, 931, 431, "兩條路", fill="#FFF2D5", ink=NAVY, w=172)


def diagram_biopharma(d, stage, p):
    d.ellipse((138, 281, 423, 511), fill="#DFF4EE", outline=TEAL, width=5)
    d.ellipse((229, 344, 338, 445), fill="#BDE6DB", outline=TEAL, width=4)
    text(d, (280, 394), "細胞", 30, NAVY, "mm")
    box(d, (540, 323, 784, 459), fill=PALE, outline=BLUE)
    text(d, (662, 365), "細胞內的資訊", 25, NAVY, "mm")
    text(d, (662, 415), "DNA → 訊息", 25, BLUE, "mm")
    d.line((431, 395, 525, 395), fill=TEAL, width=4)
    arrow(d, 790, 395, 871, 395, BLUE)
    for i in range(5):
        x=900+i*39
        y=389+21*math.sin(i*.9+p*2)
        dot(d, x, y, GOLD, 17)
        if i: d.line((x-39,389+21*math.sin((i-1)*.9+p*2),x, y), fill=GOLD, width=9)
    text(d, (979, 460), "蛋白質", 26, NAVY, "mm")
    if stage >= 2:
        pill(d, 158, 511, "培養細胞", fill="#DFF4EE", ink=TEAL, w=182)
    if stage == 3:
        box(d, (1070, 305, 1170, 429), fill=WHITE, outline=TEAL)
        text(d, (1120, 366), "檢查", 25, TEAL, "mm")
        arrow(d, 1086, 399, 1098, 399, TEAL)
    text(d, (632, 535), ["細胞可以製造特定蛋白質。", "遺傳資訊指導細胞組合蛋白質。", "培養後收集目標蛋白質。", "分離同檢查之後，仍需更多驗證。 "][stage], 25, TEAL, "mm")


def diagram_fashion(d, stage, p):
    # Many thin fibres gather into one yarn, then cross into a woven cloth.
    for i in range(7):
        y=311+i*22
        wobble=8*math.sin(p*4+i)
        d.line((152,y,315,y+wobble), fill=TEAL if i%2 else BLUE, width=4)
    text(d, (234, 490), "纖維", 27, NAVY, "mm")
    arrow(d, 332, 383, 417, 383, BLUE)
    for i, color in enumerate((BLUE, TEAL, GOLD)):
        points = [(x, 382 + 16*math.sin((x-445)/23 + i*2*math.pi/3 + p*.5)) for x in range(445,690,5)]
        d.line(points, fill=color, width=6, joint="curve")
    text(d, (566, 490), "紗線", 27, NAVY, "mm")
    arrow(d, 706, 383, 781, 383, BLUE)
    box(d, (807, 284, 1110, 470), fill="#EAF4FD", outline=BLUE, radius=7)
    for i in range(8):
        x=820+i*40
        d.line((x,296,x,458),fill=TEAL,width=8)
    for i in range(5):
        y=302+i*38
        d.line((818,y,1096,y),fill=GOLD,width=8)
    text(d, (959, 490), "布料", 27, NAVY, "mm")
    if stage == 2: pill(d, 907, 504, "成分 + 結構", fill="#FFF2D5", ink=NAVY, w=220)
    if stage == 3: pill(d, 907, 504, "棉 + 聚酯", fill="#DFF4EE", ink=TEAL, w=220)
    text(d, (635, 541), ["布料係由細長纖維一步步做成。", "纖維 → 紗線 → 交織成布。", "材料與織法影響布料特性。", "混紡比例要查實際衣物標籤。 "][stage], 25, TEAL, "mm")


def diagram_finance(d, stage, p):
    pill(d, 986, 216, "示例假設", fill="#FFF2D5", ink=NAVY, w=170)
    box(d, (137, 302, 415, 475), fill=PALE, outline=BLUE)
    text(d, (276, 347), "本金", 28, MUTED, "mm")
    text(d, (276, 411), "1,000 元", 48, NAVY, "mm")
    arrow(d, 433, 388, 526, 388, BLUE)
    d.ellipse((552, 294, 764, 506), fill="#FFF1D5", outline=GOLD, width=5)
    text(d, (658, 367), "年利率", 27, NAVY, "mm")
    text(d, (658, 425), "2%", 48, NAVY, "mm")
    arrow(d, 787, 388, 874, 388, BLUE)
    box(d, (899, 302, 1158, 475), fill="#E4F5F0", outline=TEAL)
    text(d, (1029, 347), "單利一年", 27, MUTED, "mm")
    text(d, (1029, 411), "20 元", 48, NAVY, "mm")
    if stage >= 1: pill(d, 572, 516, "2% = 0.02", fill=WHITE, ink=BLUE, w=174)
    if stage >= 2: text(d, (640, 256), "1,000 × 0.02 = 20", 30, TEAL, "mm")
    if stage == 3: text(d, (640, 540), "示例假設：單利、存滿一年；實際條款另看。", 25, TEAL, "mm")


DIAGRAMS = {
    "software": diagram_software,
    "chip": diagram_chip,
    "solar": diagram_solar,
    "ev": diagram_ev,
    "biopharma": diagram_biopharma,
    "fashion": diagram_fashion,
    "finance": diagram_finance,
}


def diagram_generic(d, stage, progress, lesson):
    labels = lesson["labels"]
    count = len(labels)
    kind = lesson["kind"]
    left, right = 118, 1162
    top, bottom = 251, 479

    def node(index, x, y, w, h, active=False, fill=WHITE):
        ink = BLUE if active else LINE
        box(d, (x, y, x+w, y+h), fill=PALE if active else fill, outline=ink, radius=18, width=4 if active else 3)
        lines = wrap(d, labels[index], w-28, 25)
        line_height = 34
        start = y + h/2 - (len(lines)-1)*line_height/2
        for row, value in enumerate(lines[:3]):
            text(d, (x+w/2, start+row*line_height), value, 25, NAVY if active else MUTED, "mm")

    if kind in ("flow", "cycle"):
        gap = 38 if count >= 4 else 68
        width = min(250, int((right-left-gap*(count-1))/count))
        total = count*width + gap*(count-1)
        xs = [int((WIDTH-total)/2)+i*(width+gap) for i in range(count)]
        y, height = 308, 116
        visited = 0
        if stage >= 3:
            visited = count
        elif stage == 2:
            visited = max(1, min(count, int(progress*(count-1))+1))
        elif stage == 1:
            visited = 1
        for i, x in enumerate(xs):
            node(i,x,y,width,height,active=i<visited)
            if i < count-1:
                arrow(d,x+width+8,y+height/2,xs[i+1]-9,y+height/2,BLUE if i<visited-1 else LINE,5)
        if stage == 2 and count > 1:
            distance = progress*(count-1)
            segment = min(count-2,int(distance))
            fraction = distance-segment
            x1 = xs[segment]+width+8
            x2 = xs[segment+1]-9
            moving_dot(d,x1,y+height/2,x2,y+height/2,fraction,GOLD,12)
        if kind == "cycle":
            d.line((xs[-1]+width/2, y+height+10, xs[-1]+width/2, 493), fill=TEAL, width=5)
            d.line((xs[-1]+width/2,493,xs[0]+width/2,493), fill=TEAL, width=5)
            arrow(d,xs[0]+width/2,493,xs[0]+width/2, y+height+12,TEAL,5)
            text(d,(640,528),"完成後回到起點，循環再次開始",22,TEAL,"mm")

    elif kind == "compare":
        gap = 28
        width = int((right-left-gap*(count-1))/count)
        xs = [left+i*(width+gap) for i in range(count)]
        for i,x in enumerate(xs):
            active = stage >= 3 or (stage >= 2 and i < min(2,count)) or (stage == 1 and i == 0)
            node(i,x,top,width,178,active=active)
        if count >= 2:
            text(d,(640,477),"選項並排，逐項比較差異",24,TEAL,"mm")

    elif kind == "parts":
        cols = 2 if count > 2 else count
        rows = math.ceil(count/cols)
        gap_x, gap_y = 34, 22
        width = int((right-left-gap_x*(cols-1))/cols)
        height = int((bottom-top-gap_y*(rows-1))/rows)
        for i in range(count):
            row, col = divmod(i,cols)
            x, y = left+col*(width+gap_x), top+row*(height+gap_y)
            active = stage >= 3 or (stage >= 2 and i < min(count,3)) or (stage == 1 and i == 0)
            node(i,x,y,width,height,active=active)

    elif kind == "bars":
        values = lesson.get("values", [])
        max_value = max([1,*values])
        scale = max_value*1.2
        row_height = min(60, int((bottom-top-12*(count-1))/count))
        for i,label in enumerate(labels):
            y=top+i*(row_height+12)
            ink = BLUE if (stage >= 3 or (stage >= 2 and i == 0)) else MUTED
            text(d,(left,y+row_height/2),label,22,ink,"lm")
            xbar=left+315
            width_bar=670
            d.rounded_rectangle((xbar,y+13,xbar+width_bar,y+row_height-13),radius=11,fill=PALE)
            amount=values[i] if i<len(values) else 0
            portion=progress if stage==2 and i==0 else (1 if stage>=3 or (stage>=2 and i>0) else .45)
            fill_width=int(width_bar*min(1,amount/scale)*portion)
            if fill_width>0:
                d.rounded_rectangle((xbar,y+13,xbar+fill_width,y+row_height-13),radius=11,fill=BLUE if i==0 else TEAL)
            shown=amount if not (stage==2 and i==0) else amount*progress
            unit=lesson.get("unit","")
            text(d,(xbar+width_bar+18,y+row_height/2),f"{shown:.1f}{unit}",21,NAVY,"lm")

    else:
        cols = 2 if count > 2 else count
        rows = math.ceil(count/cols)
        gap_x, gap_y = 28, 22
        width = int((right-left-gap_x*(cols-1))/cols)
        height = int((bottom-top-gap_y*(rows-1))/rows)
        for i in range(count):
            row,col=divmod(i,cols)
            x,y=left+col*(width+gap_x),top+row*(height+gap_y)
            active = stage >= 3 or (stage >= 2 and i < min(count,3)) or (stage == 1 and i == 0)
            node(i,x,y,width,height,active=active)

    if stage >= 3:
        pill(d, 500, 220, "讀圖重點", fill="#D9F4F1", ink=TEAL, w=280)


def wrap(draw, phrase, max_width, size=30):
    lines, line = [], ""
    for ch in phrase:
        candidate = line + ch
        if line and draw.textlength(candidate, font=FONTS[size]) > max_width:
            lines.append(line)
            line = ch
        else:
            line = candidate
    if line: lines.append(line)
    return lines


def frame(lesson_id, stage, progress, caption, video_progress):
    img = Image.new("RGB", (WIDTH, HEIGHT), "#F3F7FC")
    d = ImageDraw.Draw(img)
    d.rectangle((0, 0, 16, HEIGHT), fill=BLUE)
    d.rectangle((0, 0, WIDTH, 8), fill=TEAL)
    text(d, (68, 33), f"探索相關學科知識  /  {DATA[lesson_id].get('levelLabel','中學入門')}", 22, BLUE)
    text(d, (68, 78), DATA[lesson_id]["title"], 48, NAVY)
    pill(d, 995, 37, DATA[lesson_id]["industry"], fill="#E1EEF9", ink=BLUE, w=215)
    for i in range(len(DATA[lesson_id]["segments"])):
        bar_count=len(DATA[lesson_id]["segments"])
        bar_gap=12
        bar_width=int((1142-bar_gap*(bar_count-1))/bar_count)
        x=70+i*(bar_width+bar_gap)
        fill = BLUE if i <= stage else LINE
        d.rounded_rectangle((x, 161, x+bar_width, 170), radius=5, fill=fill)
    box(d, (68, 191, 1211, 568), fill=WHITE, outline=LINE, radius=28, width=3)
    if lesson_id in DIAGRAMS:
        DIAGRAMS[lesson_id](d, stage, progress)
    else:
        diagram_generic(d,stage,progress,DATA[lesson_id])
    box(d, (69, 584, 1211, 700), fill=NAVY, outline=NAVY, radius=20, width=1)
    lines = wrap(d, caption, 1050, 30)
    if len(lines) > 2:
        raise ValueError(f"Subtitle exceeds two lines: {lesson_id}/{stage}: {lines}")
    y0 = 626 if len(lines) == 1 else 607
    for i, line in enumerate(lines):
        text(d, (640, y0+i*39), line, 30, WHITE, "mm")
    d.rounded_rectangle((69, 706, 69+int(1142*video_progress), 713), radius=3, fill=TEAL)
    return img


def timestamp(seconds):
    ms = round(seconds * 1000)
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02}:{m:02}:{s:02}.{ms:03}"


def make_audio_and_captions(lesson_id, lesson):
    audio_dir = ROOT / "audio"
    clips = []
    for i, line in enumerate(lesson["segments"]):
        path = audio_dir / f"{lesson_id}-{i}.wav"
        with wave.open(str(path), "rb") as source:
            assert (source.getnchannels(),source.getsampwidth(),source.getframerate()) == (1,2,16000), path
            clips.append(source.readframes(source.getnframes()))
    gap_samples = int(.35 * 16000)
    lead_samples = int(.3 * 16000)
    silence = b"\0\0"
    spans = []
    cursor = lead_samples
    with wave.open(str(audio_dir / f"{lesson_id}-complete.wav"), "wb") as combined:
        combined.setparams((1,2,16000,0,"NONE","not compressed"))
        combined.writeframes(silence * lead_samples)
        for i, clip in enumerate(clips):
            start = cursor/16000
            combined.writeframes(clip)
            cursor += len(clip)//2
            end = cursor/16000
            spans.append((start,end))
            if i != len(clips)-1:
                combined.writeframes(silence * gap_samples)
                cursor += gap_samples
        combined.writeframes(silence * lead_samples)
        cursor += lead_samples
    cues = ["WEBVTT", ""]
    for i, (start,end) in enumerate(spans):
        cues += [str(i+1), f"{timestamp(start)} --> {timestamp(end)}", lesson["segments"][i], ""]
    (OUT / f"{lesson_id}.vtt").write_text("\n".join(cues), encoding="utf-8")
    (OUT / f"{lesson_id}.txt").write_text(lesson["title"]+"\n\n"+"\n".join(lesson["segments"])+"\n", encoding="utf-8")
    return spans, cursor/16000


def render_one(lesson_id, lesson):
    spans, duration = make_audio_and_captions(lesson_id, lesson)
    cover = frame(lesson_id, 0, .7, lesson["segments"][0], 0)
    cover.save(OUT / f"{lesson_id}.jpg", quality=86, optimize=True)
    cmd = ["ffmpeg","-hide_banner","-loglevel","error","-y",
           "-f","rawvideo","-pix_fmt","rgb24","-s",f"{WIDTH}x{HEIGHT}","-r",str(FPS),"-i","-",
           "-i",str(ROOT / "audio" / f"{lesson_id}-complete.wav"),
           "-c:v","libx264","-preset","veryfast","-crf","28","-pix_fmt","yuv420p",
           "-c:a","aac","-b:a","64k","-shortest","-movflags","+faststart",str(OUT / f"{lesson_id}.mp4")]
    encoder = subprocess.Popen(cmd, stdin=subprocess.PIPE, stderr=subprocess.PIPE)
    try:
        for n in range(math.ceil(duration*FPS)):
            t = n/FPS
            stage = 0
            for i, (start,end) in enumerate(spans):
                if t >= start: stage = i
            start,end=spans[stage]
            p=(t-start)/max(end-start,.1)
            img=frame(lesson_id,stage,p,lesson["segments"][stage],t/duration)
            encoder.stdin.write(img.tobytes())
    except Exception:
        encoder.kill()
        raise
    finally:
        encoder.stdin.close()
    err=encoder.stderr.read().decode("utf-8",errors="replace")
    if encoder.wait()!=0: raise RuntimeError(f"FFmpeg failed for {lesson_id}: {err}")
    print(f"{lesson_id}: {duration:.2f}s, {(OUT / f'{lesson_id}.mp4').stat().st_size/1024:.0f} KiB", flush=True)


def render_slideshow_one(lesson_id, lesson):
    """Render a lightweight animated four-scene video for lesson-data topics."""
    spans, duration = make_audio_and_captions(lesson_id, lesson)
    frame(lesson_id, 0, .7, lesson["segments"][0], 0).save(OUT / f"{lesson_id}.jpg", quality=86, optimize=True)
    with tempfile.TemporaryDirectory(prefix="subject-video-frames-") as directory:
        frame_paths=[]
        for stage, segment in enumerate(lesson["segments"]):
            image=frame(lesson_id,stage,.72,segment,(stage+1)/len(lesson["segments"]))
            frame_path=Path(directory)/f"scene-{stage}.jpg"
            image.save(frame_path,quality=88,optimize=True)
            frame_paths.append(frame_path)

        fps=12
        command=["ffmpeg","-hide_banner","-loglevel","error","-y"]
        for frame_path,(start,end) in zip(frame_paths,spans):
            command += ["-loop","1","-framerate",str(fps),"-t",f"{end-start:.3f}","-i",str(frame_path)]
        audio_index=len(frame_paths)
        command += ["-i",str(ROOT/"audio"/f"{lesson_id}-complete.wav")]
        filters=[]
        labels=[]
        for index in range(len(frame_paths)):
            label=f"v{index}"
            labels.append(f"[{label}]")
            filters.append(
                f"[{index}:v]zoompan=z='min(zoom+0.00015,1.035)':"
                f"x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':"
                f"d=1:s={WIDTH}x{HEIGHT}:fps={fps},settb=AVTB,setpts=PTS-STARTPTS,format=yuv420p[{label}]"
            )
        filters.append(f"{''.join(labels)}concat=n={len(frame_paths)}:v=1:a=0[vout]")
        command += [
            "-filter_complex",";".join(filters),"-map","[vout]","-map",f"{audio_index}:a",
            "-c:v","libx264","-preset","veryfast","-crf","28","-pix_fmt","yuv420p",
            "-c:a","aac","-b:a","64k","-shortest","-movflags","+faststart",
            str(OUT/f"{lesson_id}.mp4")
        ]
        result=subprocess.run(command,capture_output=True,text=True)
        if result.returncode:
            raise RuntimeError(f"FFmpeg failed for {lesson_id}: {result.stderr}")
    print(f"{lesson_id}: {duration:.2f}s, {(OUT / f'{lesson_id}.mp4').stat().st_size/1024:.0f} KiB", flush=True)


if __name__ == "__main__":
    import sys
    args=sys.argv[1:]
    if args and args[0].endswith('.json'):
        DATA=json.loads(Path(args.pop(0)).read_text(encoding="utf-8"))
    requested = args or list(DATA)
    for lesson_id in requested:
        if lesson_id in DIAGRAMS:
            render_one(lesson_id, DATA[lesson_id])
        else:
            render_slideshow_one(lesson_id, DATA[lesson_id])
