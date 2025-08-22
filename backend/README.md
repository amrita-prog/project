# Backend (Django + DRF)

## Quick start
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py runserver 0.0.0.0:8000
```

## Auth (JWT)
- POST `/api/auth/token` → { access, refresh }
- POST `/api/auth/token/refresh`
- POST `/api/auth/register` → { id, email }
- GET `/api/me` → current user

## Core resources
- Students: `/api/students/` CRUD
- Subjects: `/api/subjects/` CRUD
- Templates: `/api/templates/` CRUD (multipart)
- Exams: `/api/exams/` CRUD
- Scans: `/api/scans/` create (multipart: `student`, `exam`, `image_file`) + list/detail
- Results: `/api/results/` list/detail
- Reports: `/api/reports/overview`, `/api/reports/subjects`, `/api/reports/recent`

## OpenAPI docs
- Schema: `/api/schema/`
- Swagger UI: `/api/docs/`

## Environment
Copy `.env.example` to `.env` and set values as needed.

- Redis: `CELERY_BROKER_URL=redis://localhost:6379/0`
- Local file storage by default. For S3:
```
DEFAULT_FILE_STORAGE=storages.backends.s3boto3.S3Boto3Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_STORAGE_BUCKET_NAME=...
AWS_S3_REGION_NAME=...
```

## Celery worker
```powershell
cd backend
.\.venv\Scripts\Activate.ps1
celery -A core worker -l info
```

## Notes
- `scans/tasks.py` contains a placeholder grading task. Replace with real OCR/ML pipeline.