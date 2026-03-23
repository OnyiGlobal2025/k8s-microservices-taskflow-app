# TaskFlow Microservices Platform
![Docker](https://img.shields.io/badge/Docker-Containerized-blue?logo=docker)
![Kubernetes](https://img.shields.io/badge/Kubernetes-Orchestrated-blue?logo=kubernetes)
![KIND](https://img.shields.io/badge/KIND-Local%20Cluster-orange)
![Node.js](https://img.shields.io/badge/Node.js-Backend-green?logo=node.js)
![React](https://img.shields.io/badge/React-Frontend-blue?logo=react)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-blue?logo=postgresql)
![DevOps](https://img.shields.io/badge/DevOps-Project-critical)

A production-style full stack task management application built locally with Docker, Docker Compose, Kubernetes, and KIND.


## Project Overview

TaskFlow is a portfolio-grade DevOps project that demonstrates how to build, containerize, orchestrate, and expose a full stack microservices application in a local Kubernetes environment.

The application includes:
- a React frontend
- a Node.js/Express backend API
- a PostgreSQL database
- Dockerized services
- Kubernetes Deployments, Services, ConfigMap, and Secret
- NGINX Ingress for browser access
- readiness probes and rolling update strategy

# 🚀 Live Project Preview

![App UI](docs/screenshots/k8s-ingress-app-working-kind.png)

## Why I Built This Project

I built this project to simulate a real production-style DevOps workflow locally.  
The goal was to move beyond basic containerization and demonstrate end-to-end service orchestration using Kubernetes on KIND.

This project shows my ability to:
- build and containerize application services
- manage multi-service communication
- configure Kubernetes workloads
- inject configuration securely using ConfigMaps and Secrets
- expose services through Ingress
- document a project clearly for recruiters and technical reviewers

## Tech Stack

### Frontend
- React
- Vite
- Nginx

### Backend
- Node.js
- Express

### Database
- PostgreSQL

### DevOps / Platform
- Docker
- Docker Compose
- Kubernetes
- KIND
- kubectl
- NGINX Ingress Controller

## Project Structure

```
taskflow-microservices-platform/
│
├── frontend/
├── backend/
├── k8s/
│ ├── namespace/
│ ├── config/
│ ├── backend/
│ ├── frontend/
│ └── ingress/
├── docs/
│ ├── architecture/
│ ├── screenshots/
│ └── troubleshooting/
├── scripts/
├── docker-compose.yml
├── .gitignore
└── README.md
```


##  Architecture Overview

This project follows a microservices architecture deployed on Kubernetes:

- Ingress routes external traffic
- Frontend serves the UI
- Backend handles API logic
- PostgreSQL stores persistent data

![Architecture Diagram](docs/architecture/architecture-diagram.png)


## Key Kubernetes Features Implemented

- Dedicated namespace for application isolation
- Backend Deployment with rolling update strategy
- Frontend Deployment with rolling update strategy
- Readiness probes for frontend and backend
- ConfigMap for database host, name, and port
- Secret for database username and password
- ClusterIP Services for frontend and backend
- NGINX Ingress for browser routing


## How the Application Works

1. A user opens the frontend in the browser.
2. The frontend sends API requests to the backend.
3. The backend connects to PostgreSQL.
4. Tasks are stored and retrieved from the database.
5. Kubernetes manages the app lifecycle through Deployments and Services.


## Docker Workflow

## Frontend
-  Built with a multi-stage Dockerfile
-  Served with Nginx

## Backend
-  Built with Node.js Alpine image
-  Uses environment variables for database configuration

## Docker Compose

Docker Compose was used to run frontend and backend together locally before moving to Kubernetes.

## Kubernetes Workflow

The application was deployed locally to a KIND cluster using Kubernetes manifests for:
- namespace
- Secret
- ConfigMap
- backend Deployment and Service
- frontend Deployment and Service
- Ingress


## Screenshots / Proof of Deployment

#  Adding a Task via UI

![Add Task](docs/screenshots/k8s-ingress-add-task.png)

### Kubernetes Resources

![K8s Resources](docs/screenshots/k8s-taskflow-all-resources.png)

### Database Persistence

![PostgreSQL Data](docs/screenshots/postgres-final-task-data.png)

### Backend Logs

![Backend Logs](docs/screenshots/backend-request-logs.png)



## Commands Used

## Create KIND cluster
```
kind create cluster --name taskflow-cluster
```

## Load Docker images into KIND

```
kind load docker-image frontend-app --name taskflow-cluster
kind load docker-image taskflow-backend --name taskflow-cluster
```

## Apply Kubernetes manifests

```
kubectl apply -f k8s/namespace/namespace.yaml
kubectl apply -f k8s/config/postgres-secret.yaml
kubectl apply -f k8s/config/postgres-configmap.yaml
kubectl apply -f k8s/backend/backend-deployment.yaml
kubectl apply -f k8s/backend/backend-service.yaml
kubectl apply -f k8s/frontend/frontend-deployment.yaml
kubectl apply -f k8s/frontend/frontend-service.yaml
kubectl apply -f k8s/ingress/taskflow-ingress.yaml
```

## Challenges I Solved

- Node.js version mismatch during frontend Docker build
- Local PostgreSQL password/authentication issues
- Difference between localhost on host machine vs localhost inside containers
- Backend container access to PostgreSQL on Windows host
- Kubernetes ConfigMap not found during backend pod startup
- Browser access differences between internal Kubernetes service names and localhost
- Ingress access on KIND requiring local workarounds


## What I Learned

From this project, I learned how to:

- move from local development to containerized services
- use Docker Compose for multi-service orchestration
- deploy applications to Kubernetes on KIND
- manage configuration securely
- debug Kubernetes deployment issues
- expose services with Ingress in a local cluster


## Future Improvements
- Deploy PostgreSQL inside Kubernetes instead of using host PostgreSQL
- Add liveness probes
- Add monitoring with Prometheus and Grafana
- Introduce CI/CD with GitHub Actions
- Use custom image tags instead of latest
- Add TLS for local ingress testing


## Author

Built by [Onyedika Okoro]


## License

This project is for learning, portfolio, and demonstration purposes