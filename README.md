# React Django SWC Project

مشروع يتضمن Django باك إند و React فرونت إند مع SWC عبر Vite.

## تشغيل الباك إند

1. افتح الطرفية في `backend`
2. أنشئ بيئة:
   - `python -m venv venv`
3. فعّل البيئة:
   - `.[1m\venv\Scripts\Activate.ps1[0m` (PowerShell)
4. ثبت الحزم:
   - `pip install -r requirements.txt`
5. أنشئ قواعد البيانات:
   - `python manage.py migrate`
6. شغّل الخادم:
   - `python manage.py runserver`

## تشغيل الفرونت إند

1. افتح الطرفية في `frontend`
2. ثبت الحزم:
   - `npm install`
3. شغل التطبيق:
   - `npm run dev`

## الربط بين الفرونت و الباك

- تم تكوين Vite proxy ليحوّل طلبات `/api` إلى `http://127.0.0.1:8000`
- واجهة React تستدعي `GET /api/hello/`
