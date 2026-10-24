import os
from PIL import Image, ImageDraw

def simulate_css(img_path, out_path, obj_pos_y=0, scale=1.0, container_size=300):
    im = Image.open(img_path)
    # Wrapper is container_size x container_size
    cs = container_size
    
    # In CSS:
    # .graduate-image-wrapper { width: 150px; height: 150px; border-radius: 50%; overflow: hidden; }
    # .graduate-img { width: 100%; height: 100%; object-fit: cover; object-position: center <pos_y>%; transform: scale(<scale>); }
    
    # Let's compute exact CSS cover sizing:
    # To cover a square cs x cs with an image of aspect ratio im.width : im.height (where h > w):
    # rendered width = cs
    # rendered height = cs * im.height / im.width
    rendered_w = cs
    rendered_h = int(cs * im.height / im.width)
    
    # Rescale image to rendered size
    resized = im.resize((rendered_w, rendered_h), Image.Resampling.LANCZOS)
    
    # object-position: center (x=50%), pos_y (0% = top, 100% = bottom)
    # extra vertical overflow is:
    overflow_y = rendered_h - cs
    top_crop = int(overflow_y * (obj_pos_y / 100.0))
    
    # Crop the cs x cs viewport
    viewport = resized.crop((0, top_crop, cs, top_crop + cs))
    
    # Apply transform: scale(scale) around center
    if scale != 1.0:
        sw = int(cs * scale)
        sh = int(cs * scale)
        scaled = viewport.resize((sw, sh), Image.Resampling.LANCZOS)
        # re-crop or pad to cs x cs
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
            
    # Apply circular mask
    mask = Image.new('L', (cs, cs), 0)
    draw = ImageDraw.Draw(mask)
    draw.ellipse((0, 0, cs, cs), fill=255)
    
    result = Image.new('RGBA', (cs, cs), (255, 255, 255, 0))
    result.paste(viewport, (0, 0), mask)
    
    # Draw border
    draw_res = ImageDraw.Draw(result)
    draw_res.ellipse((2, 2, cs-2, cs-2), outline=(15, 118, 110, 200), width=4)
    result.save(out_path)

# Let's test different options for zwehtet, ayemyamon, aunghtaymyint
for pos in [0, 5, 10, 15, 20]:
    simulate_css('src/assets/zwehtet-ဆေးတက္ကသိုလ်(မန္တလေး)-၂၀၁၆-၂၀၂၃.jpg', f'preview_zwe_pos_{pos}.png', obj_pos_y=pos, scale=1.0)

for scale in [1.0, 1.06, 1.15]:
    simulate_css('src/assets/zwehtet-ဆေးတက္ကသိုလ်(မန္တလေး)-၂၀၁၆-၂၀၂၃.jpg', f'preview_zwe_sc_{scale}.png', obj_pos_y=0, scale=scale)

print("Simulations complete")
