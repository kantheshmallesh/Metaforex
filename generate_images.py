import os
import requests
from PIL import Image
from io import BytesIO

target_dir = r"C:\Users\Kanthesh\Downloads\Images Meta"
os.makedirs(target_dir, exist_ok=True)

images = {
    "1_Currency_Exchange": "https://images.unsplash.com/photo-1580519542036-ed47f3e42214?q=80&w=2400",
    "2_Travel_Airport": "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2400",
    "3_Forex_Card": "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2400",
    "4_Business_Remittance": "https://images.unsplash.com/photo-1579532537598-459ecdaf39cc?q=80&w=2400",
    "5_Passports_Visas": "https://images.unsplash.com/photo-1554224154-26032ffc0d04?q=80&w=2400"
}

sizes = {
    "Landscape": (1200, 628),
    "Square": (1200, 1200),
    "Portrait": (960, 1200)
}

for name, url in images.items():
    print(f"Downloading {name}...")
    try:
        response = requests.get(url, timeout=15)
        img = Image.open(BytesIO(response.content))
        
        if img.mode != 'RGB':
            img = img.convert('RGB')
            
        for size_name, (tgt_w, tgt_h) in sizes.items():
            target_ratio = tgt_w / tgt_h
            orig_w, orig_h = img.size
            orig_ratio = orig_w / orig_h
            
            if orig_ratio > target_ratio:
                new_w = int(orig_h * target_ratio)
                new_h = orig_h
                left = (orig_w - new_w) // 2
                top = 0
                right = left + new_w
                bottom = new_h
            else:
                new_w = orig_w
                new_h = int(orig_w / target_ratio)
                left = 0
                top = (orig_h - new_h) // 2
                right = new_w
                bottom = top + new_h
                
            cropped = img.crop((left, top, right, bottom))
            resized = cropped.resize((tgt_w, tgt_h), Image.LANCZOS)
            
            filename = f"{name}_{size_name}_{tgt_w}x{tgt_h}.jpg"
            filepath = os.path.join(target_dir, filename)
            resized.save(filepath, "JPEG", quality=90)
            print(f"  -> Saved {filename}")
            
    except Exception as e:
        print(f"Error processing {name}: {e}")

print("Done!")
