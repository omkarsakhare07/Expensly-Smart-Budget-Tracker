pipeline {
    agent any

    environment {
        PORT = credentials('PORT')
        MONGODB_URI = credentials('MONGODB_URI')
        JWT_SECRET = credentials('JWT_SECRET')
        APP_DIR = '/opt/expensly'
    }

    stages {

        stage('Update Repository') {
            steps {
                sh '''
                cd $APP_DIR
                git pull origin main
                '''
            }
        }

        stage('Create .env') {
            steps {
                sh '''
                cat > $APP_DIR/backend/.env <<EOF
PORT=$PORT
MONGODB_URI=$MONGODB_URI
JWT_SECRET=$JWT_SECRET
EOF
                '''
            }
        }

        stage('Build & Deploy') {
            steps {
                sh '''
                cd $APP_DIR
                docker compose up -d --build
                '''
            }
        }
    }
}
