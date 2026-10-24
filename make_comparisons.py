from PIL import Image
from batch_preview import simulate_css

positions = [0, 6, 12, 14, 18]
ids_to_check = [
    (3, 'zwehtet', 'src/assets/zwehtet-ဆေးတက္ကသိုလ်(မန္တလေး)-၂၀၁၆-၂၀၂၃.jpg'),
    (11, 'ayemyamon', 'src/assets/ayemyamon/နိုင်ငံခြားဘာသာတက္ကသိုလ်/ayemyamon-နိုင်ငံခြားဘာသာတက္ကသိုလ်-၂၀၁၆-၂၀၁၉.jpg'),
    (14, 'ayethinzar', 'src/assets/ayethinzarkhaing-တိုင်းရင်းဆေးတက္ကသိုလ် (မန္တလေး)-၂၀၁၆-၂၀၂၂.jpg'),
    (24, 'zinmar', 'src/assets/zinmarchue-ပညာရေးကောလိပ်(မန္တလေး)-၂၀၁၇-၂၀၁၈.jpg'),
]

for gid, name, path in ids_to_check:
    strip = Image.new('RGBA', (300 * len(positions), 300), (240, 240, 240, 255))
    for i, pos in enumerate(positions):
        out_single = f'previews/single_{gid}_{pos}.png'
        simulate_css(path, out_single, obj_pos_y=pos, scale=1.0)
        im = Image.open(out_single)
        strip.paste(im, (i * 300, 0), im)
    strip.save(f'previews/comparison_{name}.png')

print("Comparisons created!")
