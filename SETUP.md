# Project Lexor - Complete Setup Guide

## Overview
This project consists of:
- **Frontend**: React Native/Expo app (`app/` directory)
- **Backend**: Django REST API (`backend/` directory)

## Quick Start

### 1. Backend Setup
```bash
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py runserver 0.0.0.0:8000
```

### 2. Frontend Setup
```bash
npm install
npm run dev
```

## Environment Configuration

### Backend Environment (.env)

1. **Copy the example file:**
```bash
cd backend
copy env.example .env
```

2. **Edit `.env` with your configuration:**

#### Basic Settings (Required)
```env
# Django
SECRET_KEY=your-secret-key-here
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1

# Redis (for Celery)
CELERY_BROKER_URL=redis://localhost:6379/0
CELERY_RESULT_BACKEND=redis://localhost:6379/0
```

#### Database (Optional - defaults to SQLite)
```env
# For PostgreSQL
DATABASE_URL=postgres://username:password@localhost:5432/dbname
```

#### Cloud Storage (Optional - defaults to local)
```env
# For AWS S3
DEFAULT_FILE_STORAGE=storages.backends.s3boto3.S3Boto3Storage
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_STORAGE_BUCKET_NAME=your-bucket-name
AWS_S3_REGION_NAME=us-east-1
AWS_S3_CUSTOM_DOMAIN=your-bucket-name.s3.amazonaws.com
```

### Frontend Configuration

The frontend is configured to connect to `http://localhost:8000/api` by default. If you change the backend URL, update `services/api.ts`:

```typescript
const API_BASE_URL = 'http://your-backend-url:8000/api';
```

## Database Setup

### SQLite (Default)
No additional setup required. Database file will be created automatically.

### PostgreSQL
1. Install PostgreSQL
2. Create a database
3. Update `.env` with your database URL
4. Run migrations:
```bash
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py migrate
```

## Redis Setup (for Celery)

### Windows
1. Download Redis for Windows
2. Start Redis server
3. Verify connection: `redis-cli ping`

### Linux/Mac
```bash
sudo apt-get install redis-server  # Ubuntu
brew install redis                 # Mac
redis-server                       # Start server
```

## Cloud Storage Setup (Optional)

### AWS S3
1. Create an S3 bucket
2. Create an IAM user with S3 permissions
3. Get Access Key ID and Secret Access Key
4. Update `.env` with your credentials

### Other Cloud Providers
Update `DEFAULT_FILE_STORAGE` in `.env` and add corresponding credentials.

## API Keys and Services

### Required Services
- **Redis**: For Celery background tasks
- **Database**: PostgreSQL (recommended) or SQLite

### Optional Services
- **AWS S3**: For file storage
- **Email Service**: For notifications (configure in Django settings)

## Testing the Setup

### 1. Backend Health Check
Visit: `http://localhost:8000/api/docs/`
- Should show Swagger UI
- Test endpoints: `/api/auth/token`, `/api/students/`

### 2. Frontend Connection
1. Start backend: `python manage.py runserver 0.0.0.0:8000`
2. Start frontend: `npm run dev`
3. Try logging in with the superuser:
   - Username: `admin`
   - Password: `admin123456`

### 3. Celery Worker
```bash
cd backend
.\.venv\Scripts\Activate.ps1
celery -A core worker -l info
```

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend is running on port 8000
   - Check CORS settings in `backend/core/settings.py`

2. **Database Connection**
   - Verify database URL in `.env`
   - Run `python manage.py migrate`

3. **Redis Connection**
   - Ensure Redis server is running
   - Check `CELERY_BROKER_URL` in `.env`

4. **File Upload Issues**
   - Check storage configuration
   - Verify file permissions

### Logs
- Backend logs: Check terminal where `runserver` is running
- Frontend logs: Check Expo/React Native logs
- Celery logs: Check worker terminal

## Production Deployment

### Backend
1. Set `DEBUG=False` in `.env`
2. Use PostgreSQL database
3. Configure proper CORS origins
4. Set up SSL/TLS
5. Use production WSGI server (Gunicorn)

### Frontend
1. Build for production: `npm run build:web`
2. Deploy static files to CDN
3. Update API URL for production

## API Documentation

Full API documentation available at:
- Swagger UI: `http://localhost:8000/api/docs/`
- OpenAPI Schema: `http://localhost:8000/api/schema/`

## Support

For issues:
1. Check the logs
2. Verify environment configuration
3. Test individual components
4. Check API documentation 