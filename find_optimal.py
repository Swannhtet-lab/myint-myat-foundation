import json
import os
from PIL import Image, ImageDraw

with open('src/data/data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

graduates = [x for x in data if x.get('category') == 'grudates']

def test_combination(pos_y, scale, origin_y=50):
    cs = 300
    banner_bleed_count = 0
    cap_cutoff_count = 0
    border_bleed_count = 0
    
    for g in graduates:
        im = Image.open(g['image'])
        rendered_w = cs
        rendered_h = int(cs * im.height / im.width)
        resized = im.resize((rendered_w, rendered_h), Image.Resampling.LANCZOS)
        
        overflow_y = rendered_h - cs
        top_crop = int(overflow_y * (pos_y / 100.0))
        top_crop = max(0, min(overflow_y, top_crop))
        
        viewport = resized.crop((0, top_crop, cs, top_crop + cs))
        
        if scale != 1.0:
            sw = int(cs * scale)
            sh = int(cs * scale)
            scaled = viewport.resize((sw, sh), Image.Resampling.LANCZOS)
            # origin_y determines where zoom happens
            # center x is 50%, origin_y is % from top of cs
            ox = cs * 0.5
            oy = cs * (origin_y / 100.0)
            
            # in scaled image, the origin point is at ox * scale, oy * scale
            left = int(ox * scale - ox)
            top = int(oy * scale - oy)
            viewport = scaled.crop((left, top, left + cs, top + cs))
            
        mask = Image.new('L', (cs, cs), 0)
        draw = ImageDraw.Draw(mask)
        draw.ellipse((0, 0, cs, cs), fill=255)
        
        res = Image.new('RGBA', (cs, cs), (0, 0, 0, 0))
        res.paste(viewport, (0, 0), mask)
        
        # Check for white banner bleed near bottom (y > cs * 0.88, within inner 40% width)
        # Note: white shirt collar might be in center, but banner has black text and spans wide
        # In original image, banner starts around y=1255 out of 1600.
        # Let's check if the banner region (y > 1255 in original image) entered the circle
        # In resized image, banner starts at 1255 / 1600 * rendered_h
        banner_in_resized = int(1254 / 1600.0 * rendered_h)
        # In viewport before scale, top_crop to top_crop + cs was taken
        # In scaled viewport:
        # A point y in viewport corresponds to:
        # y_vp = top + (y_final) / scale ... roughly:
        # Let's check directly if banner_in_resized is inside the visible circle
        # The bottom of viewport in resized image coordinates:
        # Before scale: top_crop + cs
        # With scale and origin:
        # bottom of circle in viewport is at y = cs
        # in scaled coords: y_scaled = top + cs
        # in unscaled viewport coords: y_vp = oy + (cs - oy) / scale
        # in resized coords: y_resized = top_crop + y_vp
        y_bottom_resized = top_crop + (oy + (cs - oy) / scale)
        if y_bottom_resized > banner_in_resized:
            # Banner reached bottom of circle
            # Check how much
            overlap = y_bottom_resized - banner_in_resized
            if overlap > 5: # more than a few pixels
                banner_bleed_count += 1
                
        # Check if cap cutoff at top:
        # cap in original is at y ~ 35 (about 0.02 * rendered_h)
        cap_in_resized = int(35 / 1600.0 * rendered_h)
        y_top_resized = top_crop + (oy - oy / scale)
        if y_top_resized > cap_in_resized + 5:
            cap_cutoff_count += 1

    return banner_bleed_count, cap_cutoff_count

for scale in [1.02, 1.04, 1.05]:
    for pos_y in [10, 12, 14, 15, 16, 18, 20]:
        for oy in [35, 40, 50]:
            bb, cc = test_combination(pos_y, scale, oy)
            if bb == 0 and cc == 0:
                print(f"PASS: scale={scale}, pos_y={pos_y}%, origin_y={oy}%")
