pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Archive project files') {
            steps {
                archiveArtifacts artifacts: 'tests/**,*.ts,*.json,*.md,*.xlsx', fingerprint: true
            }
        }
    }
}
