pipeline {
    agent { label 'jenkins' }

    environment {
        REMOTE_USER = 'root'
        REMOTE_HOST = '72.61.117.15'
        NAME = "Nexera-Bio-Frontend"
        SLACK_CHANNEL = '#app-development'
        SLACK_CREDENTIALS_ID = 'c2a1d268-33dd-4f53-bded-60374047c2ee'
    }

    stages {
        stage('Set Environment') {
            steps {
                script {
                    env.REMOTE_SERVER = "${env.REMOTE_USER}@${env.REMOTE_HOST}"  // ✅

                    def branch = env.BRANCH_NAME ?: 'development'
                    switch (branch) {
                        case 'development':
                            env.DEPLOY_ENV = 'dev'
                            env.REMOTE_DIR = "/www/wwwroot/Nexera-Bio-frontend-dev"
                            env.APP_PORT = "4080"
                            break
                        case 'testing':
                            env.DEPLOY_ENV = 'qa'
                            env.REMOTE_DIR = "/www/wwwroot/Nexera-Bio-frontend-qa"
                            env.APP_PORT = "4081"
                            break
                        case 'staging':
                            env.DEPLOY_ENV = 'staging'
                            env.REMOTE_DIR = "/www/wwwroot/Nexera-Bio-frontend-staging"
                            env.APP_PORT = "4082"
                            break
                        case 'production':
                            env.DEPLOY_ENV = 'prod'
                            env.REMOTE_DIR = "/www/wwwroot/Nexera-Bio-frontend-prod"
                            env.APP_PORT = "4083"
                            break
                        default:
                            error "Unsupported branch: ${branch}"
                    }
                    echo "Deploying ${branch} → ${env.DEPLOY_ENV}"
                }
            }
        }

        stage('Checkout Code') {
            steps {
                git branch: "${env.BRANCH_NAME}", url: 'git@bitbucket.org:7kc/nexera-bio-frontend.git'
            }
        }

        stage('Upload Code to Remote') {
            steps {
                script {
                    sh "rsync -av --delete --exclude='.git' ./ ${env.REMOTE_SERVER}:${env.REMOTE_DIR}/"
                    
                }
            }
        }
        stage("Changing urls in env file"){
            steps{
                script{
                    if(env.DEPLOY_ENV == 'qa'){
                        sh """ 
                            ssh ${env.REMOTE_SERVER} "sed -i 's|NEXT_PUBLIC_API_BASE_URL=.*|NEXT_PUBLIC_API_BASE_URL=https://api.qa-nexera-bio.7kctech.com/|' ${env.REMOTE_DIR}/.env"
                        """
                    }
                    else if (env.DEPLOY_ENV == "prod"){
                                                sh """ 
                            ssh ${env.REMOTE_SERVER} "sed -i 's|NEXT_PUBLIC_API_BASE_URL=.*|NEXT_PUBLIC_API_BASE_URL=https://api.nexera-bio.7kctech.com/|' ${env.REMOTE_DIR}/.env"
                        """
                    }
                }
            }
        }

        stage('Install & Build on Remote') {
            steps {
                sh """
                    ssh ${env.REMOTE_SERVER} \\
                        "cd ${env.REMOTE_DIR} && npm install && npm run build"
                """
            }
        }

        stage('Run with PM2 on Remote') {
            steps {
                sh """
                    ssh ${env.REMOTE_SERVER} "
                        cd ${env.REMOTE_DIR} && \\
                        /usr/local/bin/pm2 stop Nexera-Bio-${env.DEPLOY_ENV} || true && \\
                        /usr/local/bin/pm2 delete Nexera-Bio-${env.DEPLOY_ENV} || true && \\
                        /usr/local/bin/pm2 start 'npm run start -- -H 127.0.0.1 -p ${env.APP_PORT}' --name Nexera-Bio-${env.DEPLOY_ENV} && \\
                        /usr/local/bin/pm2 save
                    "
                """
            }
        }
    }

    post {
        success {
            slackSend channel: env.SLACK_CHANNEL, color: 'good',
                message: "✅  SUCCESS: ${env.JOB_NAME} #${env.BUILD_NUMBER} on ${env.BRANCH_NAME}"
        }
        failure {
            slackSend channel: env.SLACK_CHANNEL, color: 'danger',
                message: "❌  FAILED: ${env.JOB_NAME} #${env.BUILD_NUMBER} on ${env.BRANCH_NAME}"
        }
    }
}