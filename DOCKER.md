# Docker Setup Instructions

This project can be run using Docker. The application will be built and served on port 3000.

## Prerequisites

- Docker installed on your system
- Docker Compose (optional, but recommended)

## Building and Running

### Option 1: Using Docker Compose (Recommended)

1. Create a `.env` file in the root directory with your environment variables:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

2. Build and run the container:
   ```bash
   docker-compose up --build
   ```

3. Access the application at `http://localhost:3000`

### Option 2: Using Docker directly

1. Build the Docker image:
   ```bash
   docker build \
     --build-arg GEMINI_API_KEY=your_gemini_api_key \
     --build-arg VITE_FIREBASE_API_KEY=your_firebase_api_key \
     --build-arg VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain \
     --build-arg VITE_FIREBASE_PROJECT_ID=your_project_id \
     --build-arg VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket \
     --build-arg VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id \
     --build-arg VITE_FIREBASE_APP_ID=your_app_id \
     -t wcw-clinical-manual .
   ```

2. Run the container:
   ```bash
   docker run -p 3000:3000 wcw-clinical-manual
   ```

3. Access the application at `http://localhost:3000`

## Notes

- Environment variables are baked into the build at build time (Vite requirement)
- The application runs in production mode
- Port 3000 is exposed and mapped to the host
- The container uses a multi-stage build for optimal image size

## Stopping the Container

If using Docker Compose:
```bash
docker-compose down
```

If using Docker directly:
```bash
docker stop <container_id>
```

