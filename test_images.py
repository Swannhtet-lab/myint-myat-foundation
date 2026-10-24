import json
from PIL import Image

with open('src/data/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

graduates = [x for x in data if x.get('category') == 'grudates']
for g in graduates:
    im = Image.open(g['image'])
    w, h = im.size
    # Check bottom text banner start
    # We look for where white background starts near 75-80% of height
    banner_y = None
    for y in range(int(h * 0.70), int(h * 0.85)):
        # Check if row is mostly white (e.g. text banner background)
        row = [im.getpixel((x, y)) for x in range(int(w * 0.2), int(w * 0.8), 20)]
        if all(all(c > 235 for c in p[:3]) for p in row):
            banner_y = y
            break
    print(f"ID {g['id']}: size={w}x{h}, banner starts at y={banner_y} ({banner_y/h*100:.1f}%)" if banner_y else f"ID {g['id']}: no white banner found")
