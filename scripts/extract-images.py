"""Regenerate the site's photographic crops from the client-supplied source images.

Usage (from the repository root):
    python scripts/extract-images.py

Requires Pillow. The crop boxes are documented in docs/assets.md.
"""

from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / 'images'
RESOURCES = ROOT / 'resources'
OUT = ROOT / 'src' / 'assets' / 'images'


def save(im, name, quality=92):
    im.save(OUT / name, quality=quality, subsampling=1)
    print(f'{name}  {im.size[0]}x{im.size[1]}')


def photo(source, box, name, brightness=1.0, contrast=1.02, color=1.03):
    im = Image.open(source).convert('RGB').crop(box)
    im = ImageEnhance.Brightness(im).enhance(brightness)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Color(im).enhance(color)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.1, percent=55, threshold=3))
    save(im, name)


def duotone(source, box, name):
    im = Image.open(source).convert('RGB').crop(box)
    grey = ImageOps.autocontrast(im.convert('L'), cutoff=1)
    duo = ImageOps.colorize(grey, black='#1c1409', white='#d9ba80')
    duo = Image.blend(duo, im, 0.12)
    duo = ImageEnhance.Contrast(duo).enhance(1.08)
    duo = duo.filter(ImageFilter.GaussianBlur(0.3))
    save(duo, name, quality=90)


def warm_channel(source, box, name):
    im = Image.open(source).convert('RGB').crop(box)
    r, g, b = im.split()
    r = r.point(lambda v: min(255, int(v * 1.10 + 10)))
    g = g.point(lambda v: min(255, int(v * 1.03 + 3)))
    b = b.point(lambda v: min(255, int(v * 0.78)))
    im = Image.merge('RGB', (r, g, b))
    im = ImageEnhance.Color(im).enhance(1.08)
    im = ImageEnhance.Contrast(im).enhance(1.05)
    im = Image.blend(im, Image.new('RGB', im.size, (196, 142, 76)), 0.12)
    im = im.filter(ImageFilter.UnsharpMask(radius=1, percent=55, threshold=3))
    save(im, name)


def main():
    OUT.mkdir(parents=True, exist_ok=True)

    photo(IMAGES / 'WhatsApp Image 2026-12-05 at 2.34.34 PM (3).jpeg', (694, 0, 1260, 709), 'hero-lodge.jpg', color=1.04)
    photo(IMAGES / 'WhatsApp Image 2026-12-05 at 2.34.35 PM.jpeg', (696, 0, 1260, 709), 'who-hostess.jpg')
    photo(IMAGES / 'WhatsApp Image 2026-12-05 at 2.34.36 PM.jpeg', (0, 0, 694, 709), 'division-events.jpg')
    photo(IMAGES / 'WhatsApp Image 2026-12-05 at 2.34.36 PM (1).jpeg', (552, 0, 1260, 709), 'division-experiences.jpg')
    photo(IMAGES / 'WhatsApp Image 2026-12-05 at 2.34.36 PM (2).jpeg', (608, 0, 1260, 709), 'division-lifestyle.jpg')
    photo(IMAGES / 'WhatsApp Image 2026-12-05 at 2.34.36 PM (3).jpeg', (680, 95, 1185, 600), 'division-creative.jpg')
    photo(RESOURCES / 'pepeya hero section1.JPG', (1030, 0, 1860, 760), 'landscape-dusk.jpg', brightness=1.28, contrast=1.10, color=1.12)

    # A tighter trio of production details, duotoned to sit together as one band.
    duotone(OUT / 'division-events.jpg', (120, 300, 560, 700), 'texture-1.jpg')
    duotone(RESOURCES / 'pepeya pics section4.JPG', (750, 0, 1231, 454), 'texture-2.jpg')
    duotone(RESOURCES / 'pepeya pics section4.JPG', (1237, 0, 1849, 454), 'texture-3.jpg')
    warm_channel(RESOURCES / 'pepeya pics section4.JPG', (1237, 0, 1849, 454), 'division-community.jpg')


if __name__ == '__main__':
    main()
