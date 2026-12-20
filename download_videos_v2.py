import os
import requests

target_dir = r"C:\Users\Kanthesh\Downloads\Images Meta\Videos"
os.makedirs(target_dir, exist_ok=True)

# Function to fetch Pexels videos directly via free API
API_KEY = os.getenv("PEXELS_API_KEY")
if not API_KEY:
    raise RuntimeError("Set PEXELS_API_KEY before running this downloader.")
headers = {"Authorization": API_KEY}

queries = [
    ("currency exchange", "1_Currency_Counting", 1),
    ("foreign money", "2_Global_Fiat", 1),
    ("airport terminal", "3_Airport_Travel", 1),
    ("stock market chart", "4_Forex_Trading_Chart", 1),
    ("business handshake contract", "5_Visa_Consultation", 1),
    ("credit card payment machine", "6_Forex_Card_Tap", 1),
    ("airplane window flight", "7_Global_Flight", 1),
    ("world globe spinning", "8_Global_Remittance", 1),
    ("indian rupee counting", "9_Indian_Rupee_Notes", 1),
    ("giving cash money tip", "10_Over_Counter_Exchange", 1)
]

print("Searching and downloading Pexels HD Videos...")

for query, name, count in queries:
    print(f"\nSearching for: {query}...")
    try:
        url = f"https://api.pexels.com/videos/search?query={query}&per_page={count}&orientation=landscape"
        response = requests.get(url, headers=headers).json()
        
        if response.get("videos") and len(response["videos"]) > 0:
            video = response["videos"][0]
            
            # Find the best HD link (1920x1080 or HD)
            best_link = None
            for file in video.get("video_files", []):
                if file.get("quality") == "hd" and file.get("width", 0) >= 1280:
                    best_link = file.get("link")
                    break
            
            # Fallback to the first available link
            if not best_link and video.get("video_files"):
                 best_link = video["video_files"][0].get("link")
                 
            if best_link:
                print(f"  -> Found match. Downloading {name}.mp4...")
                vid_resp = requests.get(best_link, stream=True)
                file_path = os.path.join(target_dir, f"{name}.mp4")
                with open(file_path, 'wb') as f:
                    for chunk in vid_resp.iter_content(chunk_size=1024*1024):
                        if chunk:
                            f.write(chunk)
                print(f"  -> SUCCESSFULLY SAVED: {name}.mp4")
            else:
                print("  -> Could not find a suitable HD MP4 file.")
        else:
            print("  -> No videos found for this query.")
            
    except Exception as e:
        print(f"  -> Error API/Download: {e}")

print("\nVideo Sourcing Complete!")
