# Kubernetes Microservices Assignment (2025)

This project demonstrates a microservices-based application using **Node.js**, **PostgreSQL**, and **Kubernetes** on **Google Kubernetes Engine (GKE)**. It includes:

- API service for managing users (Node.js + Express)
- PostgreSQL database with persistence (via StatefulSet)
- DB seeding using a Kubernetes Job
- GCP GKE setup for deployments
- Kubernetes Ingress for external access

---

## 🔗 Useful Links

| Description             | Link                                                               |
| ----------------------- | ------------------------------------------------------------------ |
| 📂 **Code Repository**  | [GitHub Repo](https://github.com/shivanshuJags/k8s-api-assignment) |
| 🐳 **Docker Image**     | [Docker Hub](https://hub.docker.com/r/shivanshu95/api-service)     |
| 🌐 **Live API Service** | [http://34.31.122.205.nip.io](http://34.31.122.205.nip.io)         |

---

## 📦 Folder Structure

```
.
├── k8s/
│   ├── api-deployment.yaml
│   ├── api-service.yaml
│   ├── postgres-statefulset.yaml
│   ├── postgres-headless-service.yaml
│   ├── db-configmap-sql.yaml
│   ├── ingress.yaml
│   ├── job-seed-db.yaml
│   └── secret.yaml
├── api-service/
│   ├── Dockerfile
│   ├── package.json
│   ├── src
│       ├── app.js
│       ├── db.js
│       └── routes/
│            └── index.js
└── README.md
```

---

## 🚀 Deploy Steps (with GCP)

### 1. Setup GKE Cluster (if not created):

```bash
gcloud container clusters create k8s-demo-cluster \
  --num-nodes=2 \
  --zone=us-central1-a
```

### 2. Authenticate kubectl with GKE

```bash
gcloud container clusters get-credentials k8s-demo-cluster --zone=us-central1-a
```

---

## 📃 Deploy All Resources

```bash
kubectl apply -f k8s/secret.yaml
kubectl apply -f k8s/db-configmap-sql.yaml
kubectl apply -f k8s/postgres-statefulset.yaml
kubectl apply -f k8s/postgres-headless-service.yaml
kubectl apply -f k8s/api-service.yaml
kubectl apply -f k8s/api-deployment.yaml
kubectl apply -f k8s/ingress.yaml
```

### ✅ Seed DB with Kubernetes Job

```bash
kubectl apply -f k8s/job-seed-db.yaml
```

### ✅ (Alternative) Insert from CLI

```bash
kubectl exec -it postgres-0 -n nagp-demo -- psql -U myuser -d mydb
```

---

## 🔍 API Endpoints

### GET All Users

```bash
curl http://34.31.122.205.nip.io
```

### POST New User

```bash
curl -X POST http://34.31.122.205.nip.io \
  -H "Content-Type: application/json" \
  -d '{"name": "New User"}'
```

---

## 👨‍💼 Author

**Shivanshu Sahu**  
Email: shivanshusahu899@gmail.com  
GitHub: [your-username](https://github.com/your-username)  
Docker Hub: [shivanshu95](https://hub.docker.com/r/shivanshu95)

---

# Basic Commands

### list the pods in the kubernetes cluster

    kubectl get pods

### Detailed description of the pods curretnly running on the cluster

    kubectl get pods -o wide

### list the services in the kubernetes cluster

    kubectl get services

### list the deployments in the kubernetes cluster

    kubectl get deployments

### describe pod, deployments, services

    kubectl describe pod [POD-NAME]
    kubectl describe deployment [POD-NAME]
    kubectl describe service [POD-NAME]
