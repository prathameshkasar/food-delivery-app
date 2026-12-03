# FoodExpress – Full-Stack Application Deployment Using Docker

## 1. Project Overview

FoodExpress is a full-stack food delivery application deployed on an AWS EC2 Ubuntu server using Docker.

The main objective of this project is to gain practical experience with Docker and DevOps concepts by containerizing, deploying, managing and troubleshooting a multi-container application.

The project focuses primarily on Docker, Docker Compose, Docker networking, Docker volumes, Docker Hub, container security, image optimization and database backup and recovery.

## 2. Technology Stack

| Category | Technology |
|---|---|
| Cloud Platform | AWS EC2 |
| Operating System | Ubuntu 24.04 |
| Frontend | React.js, Vite, Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Containerization | Docker |
| Container Management | Docker Compose |
| Web Server | Nginx |
| Image Registry | Docker Hub |
| Version Control | Git and GitHub |
| Database Storage | Docker Named Volumes |

## 3. Project Architecture

The application consists of three main Docker containers:

1. **Frontend Container:** Runs the React application and Nginx web server.
2. **Backend Container:** Runs the Node.js and Express application and handles API requests.
3. **MongoDB Container:** Stores application data such as users, food items and orders.

### Application Communication Flow

```text
                 Internet
                    |
                    |
              AWS EC2 Ubuntu
                    |
                    |
              Port 80 (HTTP)
                    |
                    |
             Frontend Container
               React + Nginx
                    |
                    | /api requests
                    |
             Backend Container
               Node.js + Express
                    |
                    |
             MongoDB Container
                    |
                    |
             Docker Named Volume
```

All three containers communicate through a custom Docker bridge network named `foodexpress-network`.

## 4. Project Directory Structure

```text
food-delivery-app/
│
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── .dockerignore
│   └── package.json
│
├── backups/
│
├── docker-compose.yml
├── .env
├── .gitignore
└── README.md
```

The frontend contains the React application, while the backend contains the Express APIs, database models and application logic.

The Dockerfiles define how the frontend and backend images are built.

## 5. AWS EC2 and Docker Setup

Created an Ubuntu 24.04 EC2 instance and installed Docker Engine and Docker Compose.

Verified the installation using:

```bash
docker --version
docker compose version
docker ps
```

Configured Docker permissions for the Ubuntu user to execute Docker commands without using `sudo`.

## 6. Dockerfile Creation and Image Building

Created separate Dockerfiles for the frontend and backend.

### Backend Docker Image

Used Node.js Alpine as the base image.

Implemented:
- Working directory configuration.
- Dependency installation using `npm ci --omit=dev`.
- Application source code copying.
- Non-root container execution using the `node` user.
- Container health check.

Build command:

```bash
docker build -t foodexpress-backend:1.0 ./backend
```

### Frontend Docker Image

Implemented a multi-stage Docker build.

**Build stage:** Uses Node.js to install dependencies and build the React application.

**Production stage:** Uses Nginx Alpine to serve the production frontend files.

Build command:

```bash
docker build -t foodexpress-frontend:1.0 ./frontend
```

Verified images using:

```bash
docker images
docker history foodexpress-backend:1.0
docker history foodexpress-frontend:1.0
docker image inspect foodexpress-backend:1.0
```

## 7. Docker Networking

Created a custom Docker bridge network to enable communication between the frontend, backend and MongoDB containers.

Create network:

```bash
docker network create foodexpress-network
```

Verify network:

```bash
docker network ls
```

Inspect network:

```bash
docker network inspect foodexpress-network
```

Connected all three containers to the same network.

The backend connects to MongoDB using its container name instead of a manually configured IP address.

MongoDB connection string:

```text
mongodb://foodexpress-mongodb:27017/foodexpress
```

Configured Nginx as a reverse proxy to forward API requests to the backend:

```nginx
location /api/ {
    proxy_pass http://foodexpress-backend:5000;
}
```

This allows the frontend to communicate with the backend through Nginx.

## 8. Docker Volumes and Data Persistence

Configured a Docker named volume for MongoDB to preserve database data even if the MongoDB container is removed or recreated.

Volume name:

```text
foodexpress-mongo-data
```

Volume mount:

```text
foodexpress-mongo-data:/data/db
```

Important commands:

```bash
docker volume ls
```

```bash
docker volume inspect foodexpress-mongo-data
```

```bash
docker inspect foodexpress-mongodb
```

### Data Persistence Practical

Performed a practical test by:

1. Stopping the MongoDB container.
2. Removing the MongoDB container.
3. Recreating MongoDB with the same named volume.
4. Starting the backend again.
5. Verifying that previously stored database records remained available.

Configured Docker Compose to reuse the original volume explicitly:

```yaml
volumes:
  foodexpress-mongo-data:
    name: foodexpress-mongo-data
```

This avoids accidentally creating a different project-prefixed volume.

## 9. Running Containers Individually

Practised running the frontend, backend and MongoDB containers individually using `docker run`.

Example:

```bash
docker run -d \
  --name foodexpress-mongodb \
  --network foodexpress-network \
  -v foodexpress-mongo-data:/data/db \
  mongo:7
```

Backend container:

```bash
docker run -d \
  --name foodexpress-backend \
  --network foodexpress-network \
  -p 5000:5000 \
  -e PORT=5000 \
  -e MONGO_URI=mongodb://foodexpress-mongodb:27017/foodexpress \
  -e JWT_SECRET=YOUR_SECRET \
  foodexpress-backend:1.0
```

Frontend container:

```bash
docker run -d \
  --name foodexpress-frontend \
  --network foodexpress-network \
  -p 80:80 \
  foodexpress-frontend:1.0
```

Practised container lifecycle management:

```bash
docker ps
docker ps -a
docker stop CONTAINER_NAME
docker start CONTAINER_NAME
docker restart CONTAINER_NAME
docker rm CONTAINER_NAME
docker logs CONTAINER_NAME
docker inspect CONTAINER_NAME
docker exec -it CONTAINER_NAME sh
```

## 10. Docker Compose Implementation

Created a `docker-compose.yml` file to manage the complete multi-container application through one configuration file.

Configured:

- Three application services.
- Docker images and build configurations.
- Environment variables.
- Container restart policies.
- Custom Docker network.
- MongoDB persistent volume.
- Frontend port mapping.
- Service dependencies.

Important commands:

```bash
docker compose config
```

```bash
docker compose up -d --build
```

```bash
docker compose ps
```

```bash
docker compose logs
```

```bash
docker compose logs -f
```

```bash
docker compose restart
```

```bash
docker compose stop
```

```bash
docker compose start
```

```bash
docker compose down
```

Used Docker Compose to start, stop, restart and manage the entire FoodExpress application.

## 11. Docker Hub Integration

Created separate Docker Hub repositories for the frontend and backend images.

Repositories:

- foodexpress-backend
- foodexpress-frontend

Logged in to Docker Hub:

```bash
docker login
```

Tagged the backend image:

```bash
docker tag foodexpress-backend:1.0 YOUR_DOCKERHUB_USERNAME/foodexpress-backend:1.0
```

Tagged the frontend image:

```bash
docker tag foodexpress-frontend:1.0 YOUR_DOCKERHUB_USERNAME/foodexpress-frontend:1.0
```

Pushed the images:

```bash
docker push YOUR_DOCKERHUB_USERNAME/foodexpress-backend:1.0
```

```bash
docker push YOUR_DOCKERHUB_USERNAME/foodexpress-frontend:1.0
```

Practised downloading images from Docker Hub:

```bash
docker pull YOUR_DOCKERHUB_USERNAME/foodexpress-backend:1.0
```

```bash
docker pull YOUR_DOCKERHUB_USERNAME/foodexpress-frontend:1.0
```

Also prepared a Compose deployment configuration that uses Docker Hub images instead of building images from local source code.

## 12. Docker Security and Image Optimization

Practised important Docker security and optimization concepts.

### Security

- Configured the backend container to run as a non-root user.
- Used environment variables for sensitive configuration.
- Kept `.env` files out of Git repositories.
- Used `.dockerignore` to exclude unnecessary files.
- Avoided unnecessarily publishing MongoDB and backend ports externally.
- Used a dedicated Docker network for internal service communication.

### Image Optimization

- Used lightweight Alpine base images.
- Implemented a multi-stage frontend Docker build.
- Installed only production dependencies in the backend image.
- Used `.dockerignore` to reduce Docker build context.
- Inspected image layers using `docker history`.

## 13. MongoDB Backup and Restore

Performed a practical backup and restore exercise using temporary Alpine containers.

### Step 1: Create Backup

Used a temporary Alpine container to access the MongoDB named volume and create a compressed backup archive.

```bash
docker run --rm \
  -v foodexpress-mongo-data:/data:ro \
  -v "$PWD/backups":/backup \
  alpine \
  tar czf /backup/foodexpress-backup.tar.gz -C /data .
```

Created backup file:

```text
backups/foodexpress-backup.tar.gz
```

### Step 2: Create a Test Volume

```bash
docker volume create foodexpress-restore-test
```

### Step 3: Restore Backup

Used another temporary Alpine container to extract the backup into the separate test volume.

```bash
docker run --rm \
  -v foodexpress-restore-test:/restore \
  -v "$PWD/backups":/backup:ro \
  alpine \
  sh -c 'tar xzf /backup/foodexpress-backup.tar.gz -C /restore'
```

### Step 4: Verify Restored Files

```bash
docker run --rm \
  -v foodexpress-restore-test:/data:ro \
  alpine \
  ls -lah /data
```

Verified the presence of MongoDB storage files such as:

- WiredTiger
- collection files
- index files
- journal directory
- storage.bson

Also practised starting a separate MongoDB container using the restored volume to verify database recovery.

## 14. Docker Troubleshooting

Practised troubleshooting common Docker problems encountered during deployment.

### Backend Container Troubleshooting

```bash
docker ps -a
docker logs foodexpress-backend
docker inspect foodexpress-backend
docker restart foodexpress-backend
```

### Frontend and Nginx Troubleshooting

Investigated an Nginx startup failure caused by an incorrect backend hostname in the Nginx configuration.

Corrected the upstream configuration:

```nginx
proxy_pass http://foodexpress-backend:5000;
```

Rebuilt the frontend image and recreated the container.

### MongoDB Troubleshooting

Practised checking:

- MongoDB container status.
- Backend database connection.
- MongoDB connection string.
- Docker network connectivity.
- Volume mounting and persistence.

### Other Troubleshooting Commands

```bash
docker compose ps
docker compose logs
docker network inspect foodexpress-network
docker volume inspect foodexpress-mongo-data
docker stats
docker image inspect foodexpress-backend:1.0
docker history foodexpress-frontend:1.0
```

## 15. Application Verification

Verified the complete application deployment.

Backend health-check endpoint:

```bash
curl http://localhost/api/health
```

Expected response:

```json
{
  "status": "OK",
  "database": "Connected"
}
```

Verified:
- Frontend website accessibility.
- Backend API connectivity.
- MongoDB database connectivity.
- Customer registration and login.
- Food menu and search.
- Cart and order functionality.
- Admin dashboard and order management.

## 16. Key Docker Concepts Practised

| Docker Concept | Practical Implementation |
|---|---|
| Dockerfile | Created frontend and backend Dockerfiles |
| Docker Images | Built application images |
| Docker Containers | Ran and managed application services |
| Docker Networking | Connected multiple containers |
| Docker Volumes | Persisted MongoDB data |
| Port Mapping | Exposed frontend and backend ports |
| Docker Compose | Managed multiple services |
| Docker Hub | Pushed and pulled images |
| Multi-stage Build | Optimized frontend production image |
| Docker Security | Non-root execution and environment variables |
| Docker Backup | Created compressed MongoDB backups |
| Docker Restore | Restored files into a separate volume |
| Troubleshooting | Investigated container, network and database issues |

## 17. Learning Outcomes

Through this project, I gained hands-on experience with:

- Building and managing Docker images.
- Containerizing a full-stack application.
- Deploying multiple containers on AWS EC2.
- Configuring Docker networking and container communication.
- Managing persistent database storage.
- Automating multi-container deployment using Docker Compose.
- Publishing and retrieving images using Docker Hub.
- Optimizing Docker images using multi-stage builds.
- Implementing basic container security practices.
- Performing MongoDB backup and restore operations.
- Troubleshooting real-world Docker deployment issues.

## 18. Future Improvements

Possible improvements for future development:

- Configure HTTPS using SSL/TLS.
- Implement automated image builds and deployment using CI/CD.
- Add MongoDB health checks and service readiness conditions.
- Introduce automated database backup scheduling.
- Implement centralized container logging and monitoring.
- Deploy the application using a container orchestration platform.

---

**Project:** FoodExpress – Full-Stack Application Deployment Using Docker

**Cloud Platform:** AWS EC2

**Containerization:** Docker and Docker Compose

**Image Registry:** Docker Hub

**Version Control:** Git and GitHub
