## Activating Back-End

1.Open the folder `backend`
2.Create the Environment

- `python -m venv venv`
  3 Activate the Environment
- `.[1m\venv\Scripts\Activate.ps1[0m` (PowerShell)
  4.install the packages
- `pip install -r requirements.txt`
  5.Create the Data Base
- `python manage.py migrate`
  6.Run the server
- `python manage.py runserver`

## Activating Front-End

1.  Open the folder `frontend`
2.  install the packages

- `npm install`

3.  Run the App:

- `npm run dev`
