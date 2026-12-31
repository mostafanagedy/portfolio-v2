"""Build honest covers for the two projects that have no public deployment.

MediMind: a team project whose repository ships real UI screens; two of those
screens are composed onto the card backdrop so the card shows the actual app.
NeGo: no screens exist anywhere, so the cover is a designed plate (wordmark,
stack, abstract motif) and the card is marked code-only in the UI.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1280, 720
BOLD = "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"

BG_TOP = (13, 16, 22)
BG_BOT = (23, 27, 36)
ACCENT = (255, 159, 10)
TEXT = (247, 248, 250)
MUTED = (139, 147, 163)
FAINT = (93, 101, 115)


def backdrop():
    im = Image.new("RGB", (W, H), BG_TOP)
    d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H
        d.line([(0, y), (W, y)], fill=tuple(
            round(BG_TOP[i] + (BG_BOT[i] - BG_TOP[i]) * t) for i in range(3)))
    # soft accent glow, top right
    glow = Image.new("L", (W, H), 0)
    gd = ImageDraw.Draw(glow)
    gd.ellipse([W - 520, -260, W + 140, 400], fill=70)
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    im.paste(Image.new("RGB", (W, H), ACCENT), (0, 0), glow.point(lambda v: v // 3))
    return im


def phone(src, height):
    im = Image.open(src).convert("RGB")
    w = round(im.width * height / im.height)
    im = im.resize((w, height), Image.LANCZOS)
    r = 22
    mask = Image.new("L", (w, height), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, w - 1, height - 1], radius=r, fill=255)
    shadow = Image.new("RGBA", (w + 80, height + 80), (0, 0, 0, 0))
    ImageDraw.Draw(shadow).rounded_rectangle(
        [40, 46, 40 + w, 46 + height], radius=r, fill=(0, 0, 0, 150))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    frame = Image.new("RGBA", (w, height), (0, 0, 0, 0))
    frame.paste(im, (0, 0), mask)
    d = ImageDraw.Draw(frame)
    d.rounded_rectangle([0, 0, w - 1, height - 1], radius=r, outline=(255, 255, 255, 46), width=2)
    return frame, shadow


def medi_mind():
    im = backdrop().convert("RGBA")
    for src, x, y in [("/tmp/mm-home.png", 88, 52), ("/tmp/mm-eb248e.png", 300, 100)]:
        ph, sh = phone(src, 600)
        im.alpha_composite(sh, (x - 40, y - 46))
        im.alpha_composite(ph, (x, y))

    d = ImageDraw.Draw(im)
    x = 610
    d.rounded_rectangle([x, 150, x + 46, 156], radius=3, fill=ACCENT)
    f = ImageFont.truetype(BOLD, 66)
    d.text((x, 176), "MediMind", font=f, fill=TEXT)
    d.text((x, 268), "AI-powered medication adherence", font=ImageFont.truetype(REG, 24), fill=ACCENT)
    d.line([(x, 330), (x + 520, 330)], fill=(255, 255, 255, 26), width=1)
    f2 = ImageFont.truetype(REG, 17)
    for i, line in enumerate([
        "Next.js  ·  Node.js  ·  Express  ·  MongoDB  ·  Redis  ·  OCR",
        "Patient, caregiver and reminder workflows with role-based access",
    ]):
        d.text((x, 356 + i * 30), line, font=f2, fill=MUTED if i == 0 else FAINT)
    d.text((x, 470), "Team project  ·  Sohag University graduation project",
           font=ImageFont.truetype(REG, 16), fill=FAINT)
    return im.convert("RGB")


def nego():
    im = backdrop().convert("RGBA")
    d = ImageDraw.Draw(im)

    # abstract motif: a marketplace grid suggested with glass tiles, drawn on
    # its own layer so the translucent fills actually blend.
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    cards = [(790, 140, 300, 116), (790, 278, 300, 116), (790, 416, 300, 116)]
    for tx, ty, tw, th in cards:
        od.rounded_rectangle([tx, ty, tx + tw, ty + th], radius=14,
                             fill=(255, 255, 255, 20), outline=(255, 255, 255, 40), width=1)
        od.rounded_rectangle([tx + 18, ty + 20, tx + 100, ty + 30], radius=5, fill=(255, 255, 255, 46))
        od.rounded_rectangle([tx + 18, ty + 48, tx + 168, ty + 56], radius=4, fill=(255, 255, 255, 26))
        od.rounded_rectangle([tx + 18, ty + 70, tx + 126, ty + 78], radius=4, fill=(255, 255, 255, 20))
        od.rounded_rectangle([tx + tw - 74, ty + 20, tx + tw - 18, ty + 96], radius=10,
                             fill=(255, 159, 10, 40), outline=(255, 159, 10, 90), width=1)
    im = Image.alpha_composite(im, overlay)
    d = ImageDraw.Draw(im)

    x = 92
    d.rounded_rectangle([x, 168, x + 46, 174], radius=3, fill=ACCENT)
    d.text((x, 192), "NeGo", font=ImageFont.truetype(BOLD, 92), fill=TEXT)
    d.text((x, 312), "MERN social platform with a marketplace", font=ImageFont.truetype(REG, 24), fill=ACCENT)
    d.line([(x, 374), (x + 560, 374)], fill=(255, 255, 255, 26), width=1)
    d.text((x, 400), "React  ·  Node.js  ·  Express  ·  MongoDB  ·  Socket.IO",
           font=ImageFont.truetype(REG, 17), fill=MUTED)
    d.text((x, 430), "Posts, comments, follow graph, real-time chat, groups, events",
           font=ImageFont.truetype(REG, 17), fill=FAINT)
    d.text((x, 520), "Full stack repository  ·  no public deployment",
           font=ImageFont.truetype(REG, 16), fill=FAINT)
    return im.convert("RGB")


if __name__ == "__main__":
    medi_mind().save("/workspace/pv2/public/images/project-medimind.webp", "WEBP", quality=86, method=6)
    nego().save("/workspace/pv2/public/images/project-nego.webp", "WEBP", quality=86, method=6)
    for f in ("project-medimind", "project-nego"):
        p = f"/workspace/pv2/public/images/{f}.webp"
        import os
        print(p, os.path.getsize(p) // 1024, "KB")
