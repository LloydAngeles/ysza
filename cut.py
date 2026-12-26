# usage: python3 cut.py photo.jpg   (removes a plain background, saves images/sonny.png)
import sys
from PIL import Image, ImageDraw
im = Image.open(sys.argv[1]).convert('RGBA')
w, h = im.size
rgb = im.convert('RGB')
key = (255, 0, 254)
for xy in [(0,0),(w-1,0),(0,h-1),(w-1,h-1),(w//2,0),(0,h//2),(w-1,h//2)]:
    if rgb.getpixel(xy) != key:
        ImageDraw.floodfill(rgb, xy, key, thresh=32)
alpha = im.getchannel('A')
alpha.putdata([0 if p == key else a for p, a in zip(rgb.getdata(), alpha.getdata())])
im.putalpha(alpha)
im.crop(alpha.getbbox()).save('images/sonny.png')
