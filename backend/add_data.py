import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from api.models import Country, League, Characteristic

# Add Countries
Country.objects.get_or_create(name="Netherlands")
Country.objects.get_or_create(name="Spain")
Country.objects.get_or_create(name="Germany")
Country.objects.get_or_create(name="Italy")

# Add Leagues
League.objects.get_or_create(name="Eredivisie")
League.objects.get_or_create(name="La Liga")
League.objects.get_or_create(name="Bundesliga")
League.objects.get_or_create(name="Serie A")

# Add Characteristics
Characteristic.objects.get_or_create(name="Strong Defense")
Characteristic.objects.get_or_create(name="Fast Attack")
Characteristic.objects.get_or_create(name="Midfield Control")
Characteristic.objects.get_or_create(name="Long Pass Game")

print("✅ Data added successfully!")
