from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os
import requests
from io import BytesIO

target_dir = r"C:\Users\Kanthesh\Downloads\Images Meta\Branded"
os.makedirs(target_dir, exist_ok=True)
logo_path = r"C:\Users\Kanthesh\Music\metaforex\src\assets\logo-text.png"

font_path_bold = "C:\\Windows\\Fonts\\segoeuib.ttf"
font_path_reg = "C:\\Windows\\Fonts\\segoeui.ttf"

try:
    logo = Image.open(logo_path).convert("RGBA")
except Exception:
    logo = None

images = [
    {"bg": "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2400", "headline": "BEST CURRENCY RATES\nIN BENGALURU", "sub": "Premium Foreign Exchange"},
    {"bg": "https://images.unsplash.com/photo-1580519542036-ed47f3e42214?q=80&w=2400", "headline": "0% HIDDEN FEES\nSECURE EXCHANGE", "sub": "Transparent interbank rates"},
    {"bg": "https://images.unsplash.com/photo-1620228813739-165cde93375c?q=80&w=2400", "headline": "RBI AUTHORIZED\nMONEY CHANGER", "sub": "100% Genuine Currency"},
    {"bg": "https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=2400", "headline": "INSTANT CURRENCY\nDOORSTEP DELIVERY", "sub": "Cash & Forex Cards Available"},
    {"bg": "https://images.unsplash.com/photo-1459259191495-52eccde892c7?q=80&w=2400", "headline": "BUY & SELL 50+\nGLOBAL CURRENCIES", "sub": "Instant OTC Transactions"}
]

sizes = {
    "Landscape": (1200, 628),
    "Square": (1200, 1200),
    "Portrait": (960, 1200)
}

contact_text = "+91 98453 57630  |  Exchange@metaforex.in"
extra_contact = "#15/1, N.R Colony, Bengaluru - 560004"

for idx, item in enumerate(images):
    print(f"Processing concept {idx+1}...")
    try:
        response = requests.get(item["bg"], headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}, timeout=15)
        bg_img = Image.open(BytesIO(response.content)).convert('RGB')
        
        for size_name, (tgt_w, tgt_h) in sizes.items():
            target_ratio = tgt_w / tgt_h
            orig_w, orig_h = bg_img.size
            orig_ratio = orig_w / orig_h
            if orig_ratio > target_ratio:
                new_w = int(orig_h * target_ratio)
                new_h = orig_h
                left = (orig_w - new_w) // 2
                top = 0
            else:
                new_w = orig_w
                new_h = int(orig_w / target_ratio)
                left = 0
                top = (orig_h - new_h) // 2
            
            cropped = bg_img.crop((left, top, left + new_w, top + new_h))
            base = cropped.resize((tgt_w, tgt_h), Image.LANCZOS)
            
            overlay = Image.new('RGBA', base.size, (5, 12, 30, 200)) 
            base = base.convert('RGBA')
            out = Image.alpha_composite(base, overlay)
            
            draw = ImageDraw.Draw(out)
            
            title_size = int(tgt_w * 0.08)
            sub_size = int(tgt_w * 0.04)
            contact_size = int(tgt_w * 0.035)
            addr_size = int(tgt_w * 0.025)
            
            try:
                font_title = ImageFont.truetype(font_path_bold, title_size)
                font_sub = ImageFont.truetype(font_path_reg, sub_size)
                font_contact = ImageFont.truetype(font_path_bold, contact_size)
                font_addr = ImageFont.truetype(font_path_reg, addr_size)
            except:
                font_title = ImageFont.load_default()
                font_sub = ImageFont.load_default()
                font_contact = ImageFont.load_default()
                font_addr = ImageFont.load_default()
                
            if logo:
                logo_h = int(tgt_h * 0.08)
                logo_w = int(logo.width * (logo_h / logo.height))
                logo_resized = logo.resize((logo_w, logo_h), Image.LANCZOS)
                logo_x = (tgt_w - logo_w) // 2
                out.paste(logo_resized, (logo_x, int(tgt_h * 0.05)), logo_resized)
                
            title_bbox = draw.multiline_textbbox((0, 0), item["headline"], font=font_title, align="center")
            title_w, title_h = title_bbox[2] - title_bbox[0], title_bbox[3] - title_bbox[1]
            title_x = (tgt_w - title_w) // 2
            title_y = (tgt_h - title_h) // 2 - int(tgt_h * 0.05)
            
            draw.multiline_text((title_x, title_y), item["headline"], font=font_title, fill=(255, 215, 0, 255), align="center") 
            
            sub_bbox = draw.textbbox((0, 0), item["sub"], font=font_sub)
            sub_w = sub_bbox[2] - sub_bbox[0]
            sub_x = (tgt_w - sub_w) // 2
            sub_y = title_y + title_h + int(tgt_h * 0.02)
            draw.text((sub_x, sub_y), item["sub"], font=font_sub, fill=(255, 255, 255, 255))
            
            bar_height = max(120, int(tgt_h * 0.15))
            draw.rectangle([(0, tgt_h - bar_height), (tgt_w, tgt_h)], fill=(2, 6, 23, 255))
            
            c_bbox = draw.textbbox((0, 0), contact_text, font=font_contact)
            c_w, c_h = c_bbox[2] - c_bbox[0], c_bbox[3] - c_bbox[1]
            c_x = (tgt_w - c_w) // 2
            c_y = tgt_h - bar_height + int(bar_height * 0.25)
            draw.text((c_x, c_y), contact_text, font=font_contact, fill=(200, 220, 255, 255))
            
            a_bbox = draw.textbbox((0, 0), extra_contact, font=font_addr)
            a_w,  = a_bbox[2] - a_bbox[0],
            a_x = (tgt_w - a_w) // 2
            a_y = c_y + c_h + int(bar_height * 0.1)
            draw.text((a_x, a_y), extra_contact, font=font_addr, fill=(150, 160, 180, 255))
            
            filename = f"Ad_{idx+1}_{size_name}_{tgt_w}x{tgt_h}.jpg"
            filepath = os.path.join(target_dir, filename)
            out.convert('RGB').save(filepath, "JPEG", quality=95)
            print(f"  -> Saved {filename}")
            
    except Exception as e:
        print(f"Error processing concept {idx+1}: {e}")

print("Branded Ads Generation Complete!")
