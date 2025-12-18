import requests
try:
    response = requests.get('http://127.0.0.1:8000/api/productos/listar/')
    print(f"Status Code: {response.status_code}")
    print(f"Data: {response.json()[:2]}") # Print first 2 items
except Exception as e:
    print(f"Error connecting: {e}")
