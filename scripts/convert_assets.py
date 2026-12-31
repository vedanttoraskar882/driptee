"""
Convert and optimize all supplied driPtee Studio assets into public/assets/.
- Preserves original files in assets/ untouched.
- Converts all .HEIC photos to high-quality WebP (quality=88, method=5) with EXIF orientation applied.
- Optimizes existing .jpeg/.png product & banner photos to high-quality WebP (quality=88).
- Tightly crops transparent padding on the 8 brand graphic elements (IMG_6058-6065.PNG) while keeping alpha crisp.
- Writes public/assets/manifest.json listing every converted asset with dimensions & original filename.
"""
import json
import os
import re
from pathlib import Path
from PIL import Image, ImageOps
import pillow_heif

pillow_heif.register_heif_opener()

ROOT = Path(r"C:\Users\HP\Desktop\InnovatorOne\DRIPTEE")
SRC = ROOT / "assets"
OUT = ROOT / "public" / "assets"
OUT.mkdir(parents=True, exist_ok=True)


def slugify(text: str) -> str:
    text = text.lower().strip()
    text = re.sub(r"[^a-z0-9]+", "-", text)
    return text.strip("-")


def resize_max(img: Image.Image, max_edge: int) -> Image.Image:
    w, h = img.size
    longest = max(w, h)
    if longest <= max_edge:
        return img
    scale = max_edge / longest
    return img.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)


def trim_alpha(img: Image.Image, pad: int = 16) -> Image.Image:
    rgba = img.convert("RGBA")
    alpha = rgba.split()[-1]
    bbox = alpha.getbbox()
    if not bbox:
        return rgba
    x0 = max(0, bbox[0] - pad)
    y0 = max(0, bbox[1] - pad)
    x1 = min(rgba.width, bbox[2] + pad)
    y1 = min(rgba.height, bbox[3] + pad)
    return rgba.crop((x0, y0, x1, y1))


manifest = {
    "brand": {},
    "doodles": {},
    "bannersDesktop": [],
    "bannersMobile": [],
    "products": {},
    "skippedMedia": [],
}

# 1. Brand logos & lookbook
brand_out = OUT / "brand"
brand_out.mkdir(parents=True, exist_ok=True)

main_logo = SRC / "01_Brand_&_Logo" / "main logo.png"
if main_logo.exists():
    with Image.open(main_logo) as im:
        im = resize_max(im.convert("RGBA"), 1000)
        p = brand_out / "main-logo.png"
        im.save(p, optimize=True)
        manifest["brand"]["mainLogo"] = "/assets/brand/main-logo.png"

brand_look = SRC / "01_Brand_&_Logo" / "brand_look.png"
if brand_look.exists():
    with Image.open(brand_look) as im:
        im = resize_max(im.convert("RGB"), 1600)
        p = brand_out / "brand-look.webp"
        im.save(p, "WEBP", quality=88, method=5)
        manifest["brand"]["brandLook"] = "/assets/brand/brand-look.webp"
        # Also crop out the horizontal wordmark band (bottom ~20%) and the doodle pattern band from brand_look.png
        w, h = im.size
        # Doodle pattern band is around y=58.5% to 74.5% in brand_look.png
        pattern_crop = im.crop((0, int(h * 0.592), w, int(h * 0.742)))
        pp = brand_out / "craft-pattern-band.webp"
        pattern_crop.save(pp, "WEBP", quality=88, method=5)
        manifest["brand"]["patternBand"] = "/assets/brand/craft-pattern-band.webp"

# 2. Brand doodles & sticker logo (IMG_6058 - IMG_6065)
doodle_names = {
    "IMG_6058.PNG": "doodle-swatches",
    "IMG_6059.PNG": "doodle-candle",
    "IMG_6060.PNG": "doodle-lamp",
    "IMG_6061.PNG": "doodle-brushes",
    "IMG_6062.PNG": "doodle-hand-craft",
    "IMG_6063.PNG": "doodle-frame",
    "IMG_6064.PNG": "doodle-cushions",
    "IMG_6065.PNG": "logo-sticker",
}
elem_dir = SRC / "01_Brand_&_Logo" / "elements"
for fname, out_name in doodle_names.items():
    fp = elem_dir / fname
    if not fp.exists():
        continue
    with Image.open(fp) as im:
        trimmed = trim_alpha(im, pad=20)
        max_sz = 900 if out_name == "logo-sticker" else 640
        trimmed = resize_max(trimmed, max_sz)
        dest = brand_out / f"{out_name}.png"
        trimmed.save(dest, optimize=True)
        key = "stickerLogo" if out_name == "logo-sticker" else out_name
        if out_name == "logo-sticker":
            manifest["brand"]["stickerLogo"] = f"/assets/brand/{out_name}.png"
        else:
            manifest["doodles"][out_name] = {
                "src": f"/assets/brand/{out_name}.png",
                "w": trimmed.width,
                "h": trimmed.height,
            }

# 3. Homepage Desktop & Mobile Banners
banners_out = OUT / "banners"
banners_out.mkdir(parents=True, exist_ok=True)
banners_src = SRC / "02_Homepage_&_banner"

for i in range(1, 5):
    fp = banners_src / f"homepage desktop {i}.png"
    if fp.exists():
        with Image.open(fp) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im = resize_max(im, 1920)
            dest = banners_out / f"desktop-{i}.webp"
            im.save(dest, "WEBP", quality=88, method=5)
            manifest["bannersDesktop"].append(
                {"src": f"/assets/banners/desktop-{i}.webp", "w": im.width, "h": im.height, "source": fp.name}
            )

for i in range(1, 4):
    fp = banners_src / f"homepage mobile {i}.png"
    if fp.exists():
        with Image.open(fp) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im = resize_max(im, 1280)
            dest = banners_out / f"mobile-{i}.webp"
            im.save(dest, "WEBP", quality=88, method=5)
            manifest["bannersMobile"].append(
                {"src": f"/assets/banners/mobile-{i}.webp", "w": im.width, "h": im.height, "source": fp.name}
            )

# 4. Product folders (all 11 folders)
products_src = SRC / "03_Products_&_catalog"
products_out = OUT / "products"
products_out.mkdir(parents=True, exist_ok=True)

folder_slug_map = {
    "1- Mark of Hills (cushion cover)": "mark-of-hills",
    "2- Sun-kissed (mini cushion cover)": "sun-kissed",
    "3- Timeless Bloom (table linen)": "timeless-bloom",
    "4- Gulaboo Baithak Set (table linen)": "gulaboo-baithak",
    "5- Sunlit Botanica (platter)": "sunlit-botanica",
    "6- Ocean Resin Decor Platter": "ocean-resin-decor-platter",
    "7- Floral resin mini platter": "floral-resin-mini-platter",
    "8- love gently tufted coasters": "love-gently-tufted-coasters",
    "9- Floral & Pearl Resin Coasters": "floral-pearl-resin-coasters",
    "10- Plum & Tangerine": "plum-and-tangerine",
    "11- raw wooden lamp": "raw-wooden-lamp",
}

converted_count = 0
for folder_name, slug in folder_slug_map.items():
    fdir = products_src / folder_name
    if not fdir.exists():
        print(f"WARN missing folder: {folder_name}")
        continue
    p_out = products_out / slug
    p_out.mkdir(parents=True, exist_ok=True)
    entries = []
    files = sorted(fdir.iterdir(), key=lambda p: p.name.lower())
    idx = 1
    for fp in files:
        if not fp.is_file():
            continue
        ext = fp.suffix.lower()
        if ext == ".mov":
            manifest["skippedMedia"].append(
                {"product": slug, "file": fp.name, "reason": "MOV video (needs MP4 transcoding; ffmpeg unavailable)"}
            )
            continue
        if ext not in (".heic", ".jpeg", ".jpg", ".png"):
            manifest["skippedMedia"].append({"product": slug, "file": fp.name, "reason": f"Unsupported ext {ext}"})
            continue
        try:
            with Image.open(fp) as im:
                im = ImageOps.exif_transpose(im)
                if im.mode in ("RGBA", "LA", "P"):
                    bg = Image.new("RGB", im.size, (255, 253, 249))
                    rgba = im.convert("RGBA")
                    bg.paste(rgba, mask=rgba.split()[-1])
                    im = bg
                else:
                    im = im.convert("RGB")
                im = resize_max(im, 1600)
                is_annotated = fp.name.lower().startswith("screenshot")
                out_fname = f"{idx:02d}-{'annotated' if is_annotated else 'photo'}.webp"
                dest = p_out / out_fname
                im.save(dest, "WEBP", quality=88, method=5)
                entries.append(
                    {
                        "src": f"/assets/products/{slug}/{out_fname}",
                        "w": im.width,
                        "h": im.height,
                        "source": fp.name,
                        "annotated": is_annotated,
                        "fromHeic": ext == ".heic",
                    }
                )
                converted_count += 1
                idx += 1
        except Exception as e:
            print(f"ERR converting {fp}: {e}")
            manifest["skippedMedia"].append({"product": slug, "file": fp.name, "reason": str(e)})
    manifest["products"][slug] = entries
    print(f"  {slug}: {len(entries)} images converted")

# Save manifest
manifest_path = OUT / "manifest.json"
manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
total_out_mb = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file()) / (1024 * 1024)
print(f"\nDONE! Converted {converted_count} product images + brand/banner assets. Total public/assets size: {total_out_mb:.2f} MB")
