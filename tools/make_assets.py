#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460): caderno de campo
espiralado com binóculo, mapa de observações com alfinetes e registros.
O GIF faz os alfinetes caírem no mapa um a um. Dados reais da demo."""
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 820, 460
SERIF = "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"
SERIF_B = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"


def fonte(tam, bold=False):
    try:
        return ImageFont.truetype(SERIF_B if bold else SERIF, tam)
    except OSError:
        return ImageFont.load_default()


ALFINETES = [
    (210, 190, "Praça · 3"), (430, 150, "Córrego · 2"), (600, 230, "Campo · 2"),
    (330, 275, "Jardim · 2"), (540, 300, "Horta · 1"),
]
REGISTROS = [
    "01/12  bem-te-vi ×3 — Praça central",
    "05/12  quero-quero ×4 — Campo",
    "06/12  borboleta-azul ×7 — Jardim",
    "14/12  quero-quero ×6 — Campo",
]


def cena(t):
    img = Image.new("RGB", (W, H), (109, 127, 94))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([52, 22, 768, 438], 14, fill=(251, 247, 232))
    for x in range(110, 768, 26):
        d.line([x, 22, x, 438], fill=(227, 232, 207))
    for y in range(48, 438, 26):
        d.line([52, y, 768, y], fill=(227, 232, 207))
    for cy in range(56, 430, 44):
        d.ellipse([70, cy - 11, 92, cy + 11], outline=(138, 143, 122), width=4)
    d.text((116, 42), "Caderno de campo", font=fonte(30, True), fill=(46, 74, 52))
    d.text((116, 80), "ARA 598 · Ciência Cidadã · 10 observações · 37 indivíduos", font=fonte(15), fill=(92, 114, 99))
    # binóculo
    d.rounded_rectangle([618, 36, 652, 52], 5, fill=(58, 58, 50))
    for x in (576, 656):
        d.polygon([(x, 52), (x + 42, 52), (x + 48, 104), (x - 6, 104)], fill=(46, 74, 52))
        d.ellipse([x + 4, 88, x + 38, 122], fill=(159, 195, 216), outline=(34, 51, 31), width=4)
    d.rectangle([614, 66, 656, 78], fill=(58, 58, 50))
    # mapa
    d.rounded_rectangle([116, 112, 704, 330], 10, fill=(238, 242, 220), outline=(78, 122, 58), width=2)
    d.ellipse([86, 232, 734, 286], fill=(185, 210, 221))
    d.text((132, 124), "MAPA DE OBSERVAÇÕES (ESBOÇO)", font=fonte(13, True), fill=(78, 122, 58))
    visiveis = max(1, round(t * len(ALFINETES)))
    for x, y, rotulo in ALFINETES[:visiveis]:
        d.polygon([(x, y), (x - 9, y - 20), (x + 9, y - 20)], fill=(176, 58, 46))
        d.ellipse([x - 9, y - 38, x + 9, y - 20], fill=(176, 58, 46), outline=(251, 247, 232), width=2)
        tw = d.textlength(rotulo, font=fonte(12))
        d.rectangle([x - tw / 2 - 5, y - 62, x + tw / 2 + 5, y - 42], fill=(251, 247, 232), outline=(185, 196, 154))
        d.text((x, y - 52), rotulo, font=fonte(12), fill=(46, 74, 52), anchor="mm")
    y = 346
    for linha in REGISTROS:
        d.text((116, y), linha, font=fonte(15), fill=(46, 74, 52))
        y += 22
    # lápis sublinhando os registros (muda a cada quadro)
    d.line([116, 436, 116 + int(420 * t), 436], fill=(176, 125, 43), width=3)
    d.text((704, 416), "127.0.0.1:5980 · dados fictícios", font=fonte(12), fill=(122, 138, 109), anchor="rm")
    return img


def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    cena(1.0).save(os.path.join(ROOT, "assets", "print.png"))
    quadros = [cena(i / 11) for i in range(12)]
    quadros[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
