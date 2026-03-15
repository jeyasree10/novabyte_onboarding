
import requests

url = "http://localhost:8000/chat"
data = {
    "message": "Hello, I am a Junior Backend Engineer",
    "history": []
}

try:
    response = requests.post(url, json=data)
    print(f"Status Code: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")
