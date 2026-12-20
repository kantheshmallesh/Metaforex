import os
import requests
import uuid

target_dir = r"C:\Users\Kanthesh\Downloads\Images Meta\Videos"
os.makedirs(target_dir, exist_ok=True)

# 10 High-Quality HD videos from Pixabay & Pexels (Currency, Finance, and Travel themes)
# These direct mp4 links are meant to bypass the need for an API key for quick downloads
videos = [
    # US Dollar Counting Machine
    "https://cdn.pixabay.com/video/2019/12/16/30349-380645607_medium.mp4",
    # Euro Banknotes Falling
    "https://cdn.pixabay.com/video/2020/09/20/49968-459526149_medium.mp4",
    # Stock Market / Forex Trading Chart Animation
    "https://cdn.pixabay.com/video/2021/04/13/70923-537449830_medium.mp4",
    # People at Airport / Travel 
    "https://cdn.pixabay.com/video/2020/02/16/32338-392135010_medium.mp4",
    # Abstract Global Digital Network (Represents Remittances)
    "https://cdn.pixabay.com/video/2020/05/26/40149-425263229_medium.mp4",
    # Signing a contract / Document (Represents Visas/Passports)
    "https://cdn.pixabay.com/video/2021/01/29/63259-505494165_medium.mp4",
    # Handing over cash
    "https://cdn.pixabay.com/video/2020/08/17/47250-450059954_medium.mp4",
    # Airplane taking off
    "https://cdn.pixabay.com/video/2021/08/11/84687-586738910_medium.mp4",
    # Indian Rupee Notes (Local context)
    "https://cdn.pixabay.com/video/2022/10/18/135515-761922572_medium.mp4",
    # Global Earth Rotating (Meta Forex theme)
    "https://cdn.pixabay.com/video/2021/05/11/73831-549117366_medium.mp4"
]

names = [
    "1_Dollar_Counting_Machine",
    "2_Euro_Banknotes",
    "3_Forex_Trading_Chart",
    "4_Airport_Travel_Scene",
    "5_Global_Wire_Remittance",
    "6_Visa_Passport_Approval",
    "7_Handing_Over_Cash",
    "8_Airplane_Takeoff",
    "9_Indian_Rupee_Notes",
    "10_Global_Earth_Brand"
]

print("Starting video downloads...")
for url, name in zip(videos, names):
    print(f"Downloading {name}...")
    try:
        response = requests.get(url, stream=True, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}, timeout=30)
        
        # Check if the URL is valid/accessible
        if response.status_code == 200:
            file_path = os.path.join(target_dir, f"{name}.mp4")
            with open(file_path, 'wb') as f:
                for chunk in response.iter_content(chunk_size=1024*1024): # 1MB chunks
                    if chunk:
                        f.write(chunk)
            print(f"  -> Successfully saved {name}.mp4")
        else:
            print(f"  -> Failed to download: HTTP {response.status_code}")
    except Exception as e:
        print(f"  -> Error: {e}")

print("Download sequence complete!")
