pipeline {
    agent any

    stages {
        stage('Clone Verification') {
            steps {
                echo 'Repository cloned successfully.'
            }
        }

        stage('Build Docker Images') {
            steps {
                sh 'docker compose build'
            }
        }

        stage('Deploy Application') {
            steps {
                sh 'docker compose up -d'
            }
        }
    }
}
