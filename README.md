# 🚀 Expensly – Smart Budget Tracker

A full-stack personal finance management application deployed using DevOps practices and cloud technologies.

## 👨‍💻 Project Overview

Expensly is a smart budget tracking application that helps users manage their income, expenses, monthly budgets and savings goals.

**DevOps Implementation: Omkar Sakhare**

I worked on implementing DevOps practices to containerize, deploy and automate the application.

## 🛠️ Technologies Used

| Category | Technologies |
|---|---|
| Cloud | AWS EC2 |
| Containerization | Docker, Docker Compose |
| CI/CD | Jenkins |
| Web Server | Nginx |
| Frontend | HTML, CSS, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Version Control | Git, GitHub |
| Operating System | Ubuntu Linux |

## ✨ Application Features

- User Registration and Login
- Income and Expense Tracking
- Monthly Budget Management
- Savings Goals Management
- Financial Dashboard
- Expense Analytics and Charts
- Transaction History
- Dark Mode
- Responsive User Interface

## ⚙️ DevOps Implementation

### 1. AWS EC2 Deployment
- Launched an Ubuntu EC2 instance.
- Configured the required environment.
- Deployed the application on AWS EC2.

### 2. Docker Containerization
- Created Dockerfiles for frontend and backend.
- Containerized the application.
- Used Docker Compose to manage multiple containers.

### 3. Multi-Container Architecture

The application runs using three main containers:

- **Frontend:** Serves the application.
- **Backend:** Handles API requests and application logic.
- **MongoDB:** Stores application data.

### 4. Nginx Reverse Proxy
- Configured Nginx as a reverse proxy.
- Managed communication between frontend and backend.
- Used Nginx to handle incoming application requests.

### 5. Jenkins CI/CD Pipeline
- Configured Jenkins for automated deployment.
- Integrated GitHub with Jenkins.
- Used GitHub webhook to trigger deployment.
- Configured Jenkins credentials for environment variables.
- Used Docker Compose to rebuild and restart containers.

### 6. Docker Volumes and Networking
- Created a Docker network for container communication.
- Used Docker volumes for MongoDB persistent storage.
- Connected frontend, backend and database containers.

## 🏗️ Application Architecture

```text
                  Users
                    |
                    |
                 Internet
                    |
                    |
                AWS EC2
                    |
                    |
                  Nginx
               (Reverse Proxy)
                    |
                    |
              Docker Compose
                    |
          +---------+---------+
          |         |         |
          |         |         |
       Frontend  Backend   MongoDB
       Container Container Container
          |         |         |
          +---------+---------+
                    |
               Docker Network
                    |
               Docker Volume
              (MongoDB Data)


              CI/CD Pipeline

                  GitHub
                    |
                 Webhook
                    |
                 Jenkins
                    |
              Git Pull Code
                    |
             Docker Compose
                    |
              Application
                Updated
```

## 📂 Project Structure

```text
Expensly-Smart-Budget-Tracker/
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   ├── style.css
│   └── app.js
│
├── docker-compose.yml
├── Jenkinsfile
├── .gitignore
└── README.md
```

## 🚀 Run the Project Locally

### Prerequisites

- Docker
- Docker Compose
- Git

### Step 1: Clone Repository

```bash
git clone https://github.com/omkarsakhare07/Expensly-Smart-Budget-Tracker.git
```

### Step 2: Navigate to Project

```bash
cd Expensly-Smart-Budget-Tracker
```

### Step 3: Configure Environment Variables

Create the required environment file inside the backend directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

### Step 4: Start Application

```bash
docker compose up -d --build
```

### Step 5: Check Running Containers

```bash
docker ps
```

### Step 6: Access Application

```text
http://localhost:3000
```

## 🔄 CI/CD Workflow

The deployment process follows these steps:

1. Developer pushes code to GitHub.
2. GitHub webhook triggers Jenkins.
3. Jenkins executes the deployment pipeline.
4. Jenkins pulls the latest code.
5. Required environment variables are configured using Jenkins credentials.
6. Docker Compose rebuilds and starts the updated containers.
7. The updated application becomes available.

## 🔐 Security & Configuration

- Used Jenkins Credentials to manage sensitive environment variables.
- Used environment files for application configuration.
- Used JWT-based authentication.
- Used bcryptjs for password hashing.
- Used Docker networking for container communication.

**Note:** Never upload `.env` files, database passwords or secret keys to GitHub.

## 🎯 What I Learned

Through this project, I gained practical experience with:

- AWS EC2 deployment.
- Linux server administration.
- Docker image creation and container management.
- Docker Compose for multi-container applications.
- Nginx reverse proxy configuration.
- Jenkins CI/CD pipeline implementation.
- GitHub webhook integration.
- Docker networking and persistent volumes.
- Troubleshooting deployment and container issues.

## 👨‍💻 Developer

**Omkar Sakhare**

- GitHub: [omkarsakhare07](https://github.com/omkarsakhare07)
- Project: [Expensly – Smart Budget Tracker](https://github.com/omkarsakhare07/Expensly-Smart-Budget-Tracker)

---

⭐ If you find this project useful, feel free to explore the repository!
