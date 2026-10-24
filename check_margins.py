import json
from PIL import Image

with open('src/data/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

graduates = [x for x in data if x.get('category') == 'grudates']

for pos_y in [12, 14, 15, 16]:
    print(f"\n--- Testing pos_y = {pos_y}% ---")
    for g in graduates:
        im = Image.open(g['image'])
        w, h = im.size
        # In CSS:
        # rendered width = 300, rendered height = 300 * h / w
        rh = int(300.0 * h / w)
        overflow_y = rh - 300
        top_crop = int(overflow_y * (pos_y / 100.0))
        bottom_crop = top_crop + 300
        
        # Convert back to original image coords:
        src_top = int(top_crop * w / 300.0)
        src_bottom = int(bottom_crop * w / 300.0)
        
        # Check against banner start (1254 in 1600, or 1128 in 1440)
        banner_start = 1128 if h == 1440 else 1254
        cap_start = 35
        
        cap_margin = src_top - cap_start # if positive, cap starts before src_top (i.e. cap clipped)
        banner_margin = banner_start - src_bottom # if positive, banner hasn't been reached yet (good!)
        
        if cap_margin > 0 or banner_margin < 0:
            print(f"ID {g['id']} WARNING: cap_margin={cap_margin}px, banner_margin={banner_margin}px")
    print(f"Finished pos_y = {pos_y}%")
