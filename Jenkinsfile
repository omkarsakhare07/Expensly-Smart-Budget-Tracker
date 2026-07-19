pipeline {
    agent any

    environment {
        APP_DIR = "/opt/expensly"
    }

    stages {

        stage('Deploy') {
            steps {
                withCredentials([
                    string(credentialsId: 'PORT', variable: 'PORT'),
                    string(credentialsId: 'MONGODB_URI', variable: 'MONGODB_URI'),
                    string(credentialsId: 'JWT_SECRET', variable: 'JWT_SECRET')
                ]) {

                    sh '''
                    cd $APP_DIR

                    git pull origin main

                    cat > backend/.env <<EOF
PORT=$PORT
MONGODB_URI=$MONGODB_URI
JWT_SECRET=$JWT_SECRET
EOF

                    docker compose up -d --build
                    '''
                }
            }
        }
    }
}
