import os
import requests
from bs4 import BeautifulSoup
import re

target_dir = r"C:\Users\Kanthesh\Downloads\Images Meta\Videos"
os.makedirs(target_dir, exist_ok=True)

# Direct CDNs from royalty-free stock sources (Mixbits/Coverr) that don't block headless requests
video_urls = [
    ("https://assets.mixkit.co/videos/preview/mixkit-counting-money-by-hand-42610-large.mp4", "1_Counting_Cash"),
    ("https://assets.mixkit.co/videos/preview/mixkit-stock-market-numbers-on-a-screen-4054-large.mp4", "2_Forex_Trading_Chart"),
    ("https://assets.mixkit.co/videos/preview/mixkit-airport-departure-board-4899-large.mp4", "3_Airport_Terminal_Board"),
    ("https://assets.mixkit.co/videos/preview/mixkit-spinning-globe-animation-10870-large.mp4", "4_Spinning_Globe_Remittance"),
    ("https://assets.mixkit.co/videos/preview/mixkit-hands-of-people-holding-mobile-phones-and-using-credit-cards-40544-large.mp4", "5_Credit_Card_Payment"),
    ("https://assets.mixkit.co/videos/preview/mixkit-airplane-taking-off-in-the-sky-40283-large.mp4", "6_Airplane_Takeoff"),
    ("https://assets.mixkit.co/videos/preview/mixkit-business-men-shaking-hands-40545-large.mp4", "7_Business_Contract_Visa")
]

for url, name in video_urls:
    print(f"Downloading {name}...")
    try:
        response = requests.get(url, stream=True, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}, timeout=30)
        
        if response.status_code == 200:
            file_path = os.path.join(target_dir, f"{name}.mp4")
            with open(file_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=1024*1024):
                    if chunk:
                        f.write(chunk)
            print(f"  -> Successfully saved {name}.mp4")
        else:
            print(f"  -> Failed: HTTP {response.status_code}")
    except Exception as e:
        print(f"  -> Error: {e}")

print("\nVideo Downloading Complete!")
