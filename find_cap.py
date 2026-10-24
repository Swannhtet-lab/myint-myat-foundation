import json
from PIL import Image

with open('src/data/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

graduates = [x for x in data if x.get('category') == 'grudates']
for g in graduates:
    im = Image.open(g['image'])
    w, h = im.size
    # Find topmost non-border row (border is ~21px)
    # Check rows from 21 down
    top_person_y = None
    for y in range(22, 200):
        # sample middle
        row = [im.getpixel((x, y)) for x in range(w//2 - 100, w//2 + 100, 10)]
        # Cap is usually black or dark, but background might be purple, blue, grey, white
        # If any pixel differs significantly from background near top corners
        pass
    print(f"ID {g['id']}: size {w}x{h}")
