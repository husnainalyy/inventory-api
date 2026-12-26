pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 15, unit: 'MINUTES')
    }

    environment {
        IMAGE = 'inventory-api'
        CONTAINER = 'inventory-api'
    }

    stages {
        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker image') {
            steps {
                sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f $CONTAINER || true
                    docker run -d --name $CONTAINER --restart unless-stopped -p 3000:3000 $IMAGE:$BUILD_NUMBER
                '''
                // Fail the build if the new container does not answer.
                sh 'curl -fsS --retry 10 --retry-delay 2 --retry-all-errors http://localhost:3000/health'
            }
        }
    }

    post {
        success { echo "Deployed ${env.IMAGE}:${env.BUILD_NUMBER}" }
        failure { echo 'Pipeline failed. Later stages, including Deploy, were skipped.' }
    }
}
