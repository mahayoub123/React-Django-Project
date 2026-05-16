import requests

url = "http://127.0.0.1:8000"

countries = ["Netherlands", "Spain", "Germany", "Italy"]
leagues = ["Eredivisie", "La Liga", "Bundesliga", "Serie A"]
characteristics = ["Strong Defense", "Fast Attack", "Midfield Control"]

# Add countries
for country in countries:
    response = requests.post(f"{url}/api/country/", json={"name": country})
    print(f"Country {country}: {response.status_code}")

# Add leagues
for league in leagues:
    response = requests.post(f"{url}/api/league/", json={"name": league})
    print(f"League {league}: {response.status_code}")

# Add characteristics
for char in characteristics:
    response = requests.post(f"{url}/api/characteristic/", json={"name": char})
    print(f"Characteristic {char}: {response.status_code}")

print("\nDone!")
