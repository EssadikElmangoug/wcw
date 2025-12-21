pipeline {
    agent any

    tools {
        nodejs 'node 25'
    }

    stages {

        stage('Prepare Env') {
            steps {
                sh '''
                    cp /var/lib/jenkins/workspace/wcw/.env .env
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build React App') {
            steps {
                sh 'npm run build'
            }
        }
    }
}
