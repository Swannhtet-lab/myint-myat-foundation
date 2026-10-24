import json
import os
from PIL import Image, ImageDraw

def simulate_css(img_path, out_path, obj_pos_y=18, scale=1.0, container_size=300):
    im = Image.open(img_path)
    cs = container_size
    rendered_w = cs
    rendered_h = int(cs * im.height / im.width)
    resized = im.resize((rendered_w, rendered_h), Image.Resampling.LANCZOS)
    
    overflow_y = rendered_h - cs
    top_crop = int(overflow_y * (obj_pos_y / 100.0))
    # clamp
    top_crop = max(0, min(overflow_y, top_crop))
    
    viewport = resized.crop((0, top_crop, cs, top_crop + cs))
    
    if scale != 1.0:
        sw = int(cs * scale)
        sh = int(cs * scale)
        scaled = viewport.resize((sw, sh), Image.Resampling.LANCZOS)
        if scale > 1.0:
            left = (sw - cs) // 2
            top = (sh - cs) // 2
            viewport = scaled.crop((left, top, left + cs, top + cs))
        else:
            left = (cs - sw) // 2
            top = (cs - sh) // 2
            new_vp = Image.new('RGB', (cs, cs), (255, 255, 255))
            new_vp.paste(scaled, (left, top))
            viewport = new_vp
            
    mask = Image.new('L', (cs, cs), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, cs, cs), fill=255)
    
    result = Image.new('RGBA', (cs, cs), (255, 255, 255, 0))
    result.paste(viewport, (0, 0), mask)
    
    draw_res = ImageDraw.Draw(result)
    draw_res.ellipse((2, 2, cs-2, cs-2), outline=(15, 118, 110, 200), width=4)
    result.save(out_path)

with open('src/data/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

graduates = [x for x in data if x.get('category') == 'grudates']
os.makedirs('previews', exist_ok=True)
for g in graduates:
    simulate_css(g['image'], f"previews/grad_{g['id']}_pos18.png", obj_pos_y=18, scale=1.0)
    simulate_css(g['image'], f"previews/grad_{g['id']}_pos20.png", obj_pos_y=20, scale=1.0)
    simulate_css(g['image'], f"previews/grad_{g['id']}_pos15.png", obj_pos_y=15, scale=1.0)

print(f"Generated previews for {len(graduates)} graduates.")
