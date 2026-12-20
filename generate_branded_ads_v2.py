from PIL import Image, ImageDraw, ImageFont
import os

target_dir = r"C:\Users\Kanthesh\Downloads\Images Meta\Custom Ads"
os.makedirs(target_dir, exist_ok=True)

logo_path = r"C:\Users\Kanthesh\Music\metaforex\src\assets\logo-text.png"
font_path_bold = "C:\\Windows\\Fonts\\segoeuib.ttf"
font_path_reg = "C:\\Windows\\Fonts\\segoeui.ttf"

try:
    logo = Image.open(logo_path).convert("RGBA")
except:
    logo = None

ads_content = [
    {"headline": "BEST CURRENCY RATES\nIN BENGALURU", "sub": "Premium Foreign Exchange"},
    {"headline": "0% HIDDEN FEES\nSECURE EXCHANGE", "sub": "Transparent Interbank Rates"},
    {"headline": "RBI AUTHORIZED\nMONEY CHANGER", "sub": "100% Genuine Fiat Currency"},
    {"headline": "INSTANT CURRENCY\nDOORSTEP DELIVERY", "sub": "Cash & Forex Cards Available"},
    {"headline": "BUY & SELL 50+\nGLOBAL CURRENCIES", "sub": "Instant OTC Transactions"}
]

sizes = {
    "Landscape": (1200, 628),
    "Square": (1200, 1200),
    "Portrait": (960, 1200)
}

contact_text = "+91 98453 57630   |   Exchange@metaforex.in"
extra_contact = "#15/1, 2nd Main Rd, N.R Colony, Bengaluru - 560004"

def create_gradient(width, height, color1, color2):
    base = Image.new('RGB', (width, height), color1)
    top = Image.new('RGB', (width, height), color2)
    mask = Image.new('L', (width, height))
    mask_data = []
    for y in range(height):
        for x in range(width):
            val = int(255 * (x + y) / (width + height))
            mask_data.append(val)
    mask.putdata(mask_data)
    base.paste(top, (0, 0), mask)
    return base

for idx, item in enumerate(ads_content):
    print(f"Creating Ad {idx+1}...")
    for size_name, (tgt_w, tgt_h) in sizes.items():
        base = create_gradient(tgt_w, tgt_h, (5, 15, 35), (2, 5, 12))
        
        draw = ImageDraw.Draw(base)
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
            base.paste(logo_resized, (logo_x, int(tgt_h * 0.10)), logo_resized)
            
        title_bbox = draw.multiline_textbbox((0, 0), item["headline"], font=font_title, align="center")
        title_w, title_h = title_bbox[2] - title_bbox[0], title_bbox[3] - title_bbox[1]
        title_x = (tgt_w - title_w) // 2
        title_y = (tgt_h - title_h) // 2 - int(tgt_h * 0.02)
        
        draw.multiline_text((title_x, title_y), item["headline"], font=font_title, fill=(245, 195, 0), align="center") 
        
        sub_bbox = draw.textbbox((0, 0), item["sub"], font=font_sub)
        sub_w = sub_bbox[2] - sub_bbox[0]
        sub_x = (tgt_w - sub_w) // 2
        sub_y = title_y + title_h + int(tgt_h * 0.04)
        draw.text((sub_x, sub_y), item["sub"], font=font_sub, fill=(240, 240, 240))
        
        bar_height = max(110, int(tgt_h * 0.14))
        draw.rectangle([(0, tgt_h - bar_height), (tgt_w, tgt_h)], fill=(0, 2, 8))
        
        c_bbox = draw.textbbox((0, 0), contact_text, font=font_contact)
        c_w, c_h = c_bbox[2] - c_bbox[0], c_bbox[3] - c_bbox[1]
        c_x = (tgt_w - c_w) // 2
        c_y = tgt_h - bar_height + int(bar_height * 0.25)
        draw.text((c_x, c_y), contact_text, font=font_contact, fill=(180, 210, 255))
        
        a_bbox = draw.textbbox((0, 0), extra_contact, font=font_addr)
        a_w = a_bbox[2] - a_bbox[0]
        a_x = (tgt_w - a_w) // 2
        a_y = c_y + c_h + int(bar_height * 0.15)
        draw.text((a_x, a_y), extra_contact, font=font_addr, fill=(120, 130, 150))
        
        filename = f"MetaForex_{idx+1}_{size_name}.jpg"
        filepath = os.path.join(target_dir, filename)
        base.save(filepath, "JPEG", quality=95)

print("Branded Ads Generation Complete!")
