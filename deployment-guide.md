# HRMS Web Application Deployment Guide

## Table of Contents

1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Environment Configuration](#environment-configuration)
4. [Deployment Options](#deployment-options)
   - [Local Development](#local-development)
   - [Production Build](#production-build)
   - [Docker Deployment](#docker-deployment)
   - [Kubernetes Deployment](#kubernetes-deployment)
5. [CI/CD Pipeline](#cicd-pipeline)
6. [Monitoring and Logging](#monitoring-and-logging)
7. [Backup and Recovery](#backup-and-recovery)
8. [Troubleshooting](#troubleshooting)

## Introduction

This guide provides instructions for deploying the HRMS web application in different environments. It covers local development setup, production builds, containerization with Docker, and orchestration with Kubernetes.

## Prerequisites

Before deploying the HRMS web application, ensure you have the following prerequisites:

- **Development Environment**:
  - Node.js (v16+)
  - npm (v8+) or yarn
  - Git

- **Production Environment**:
  - Web server (Nginx, Apache, or similar)
  - SSL certificate for HTTPS
  - Domain name (optional but recommended)

- **Containerization**:
  - Docker (v20+)
  - Docker Compose (optional)

- **Orchestration**:
  - Kubernetes cluster
  - kubectl CLI
  - Helm (optional)

## Environment Configuration

The HRMS web application uses environment variables for configuration. Create a `.env` file in the root directory with the following variables:

### Development Environment

```
VITE_API_URL=http://localhost:8080/api
VITE_AZURE_CLIENT_ID=your_azure_client_id
VITE_AZURE_TENNANT_ID=your_azure_tenant_id
VITE_REDIRECT_URI=http://localhost:3000
```

### Production Environment

```
VITE_API_URL=https://api.example.com/api
VITE_AZURE_CLIENT_ID=your_azure_client_id
VITE_AZURE_TENNANT_ID=your_azure_tenant_id
VITE_REDIRECT_URI=https://hrms.example.com
```

## Deployment Options

### Local Development

To run the application in development mode:

1. Clone the repository:

```bash
git clone https://gitlab.sparity.com/hrms/hrms_web.git
cd hrms_web
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with development configuration.

4. Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Production Build

To create a production build:

1. Clone the repository:

```bash
git clone https://gitlab.sparity.com/hrms/hrms_web.git
cd hrms_web
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file with production configuration.

4. Build the application:

```bash
npm run build
```

The build output will be in the `dist` directory.

5. Deploy the build to a web server:

#### Nginx Configuration

Create an Nginx configuration file (`/etc/nginx/conf.d/hrms.conf`):

```nginx
server {
    listen 80;
    server_name hrms.example.com;

    # Redirect HTTP to HTTPS
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl;
    server_name hrms.example.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # SSL configuration
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_prefer_server_ciphers on;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-SHA384;
    ssl_session_timeout 1d;
    ssl_session_cache shared:SSL:10m;
    ssl_session_tickets off;

    # Security headers
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload";
    add_header X-Content-Type-Options nosniff;
    add_header X-Frame-Options DENY;
    add_header X-XSS-Protection "1; mode=block";

    root /var/www/hrms;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Proxy API requests
    location /api/ {
        proxy_pass https://api.example.com/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

6. Copy the build files to the web server:

```bash
scp -r dist/* user@server:/var/www/hrms/
```

7. Restart Nginx:

```bash
sudo systemctl restart nginx
```

### Docker Deployment

The application includes a Dockerfile for containerization:

1. Build the Docker image:

```bash
docker build -t hrms-web .
```

2. Run the container:

```bash
docker run -p 80:80 -p 443:443 hrms-web
```

#### Docker Compose

For a more complete setup with environment variables, create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  hrms-web:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - "80:80"
      - "443:443"
    environment:
      - VITE_API_URL=https://api.example.com/api
      - VITE_AZURE_CLIENT_ID=your_azure_client_id
      - VITE_AZURE_TENNANT_ID=your_azure_tenant_id
      - VITE_REDIRECT_URI=https://hrms.example.com
    volumes:
      - ./nginx/ssl:/etc/nginx/ssl
      - ./nginx/nginx.conf:/etc/nginx/conf.d/default.conf
    restart: always
```

Run with Docker Compose:

```bash
docker-compose up -d
```

### Kubernetes Deployment

The application includes Kubernetes manifests in the `k8s` directory for deployment to Kubernetes clusters.

#### Development Environment

1. Apply the development manifests:

```bash
kubectl apply -f k8s/dev/
```

2. Check the deployment status:

```bash
kubectl get pods -n hrms-dev
```

#### Production Environment

1. Apply the production manifests:

```bash
kubectl apply -f k8s/prod/
```

2. Check the deployment status:

```bash
kubectl get pods -n hrms-prod
```

#### Helm Chart (Optional)

If you're using Helm for Kubernetes package management:

1. Install the Helm chart:

```bash
helm install hrms-web ./helm/hrms-web \
  --namespace hrms-prod \
  --set image.repository=your-registry/hrms-web \
  --set image.tag=latest \
  --set ingress.host=hrms.example.com \
  --set env.VITE_API_URL=https://api.example.com/api \
  --set env.VITE_AZURE_CLIENT_ID=your_azure_client_id \
  --set env.VITE_AZURE_TENNANT_ID=your_azure_tenant_id \
  --set env.VITE_REDIRECT_URI=https://hrms.example.com
```

2. Upgrade the Helm chart:

```bash
helm upgrade hrms-web ./helm/hrms-web \
  --namespace hrms-prod \
  --set image.tag=new-version
```

## CI/CD Pipeline

The application includes a GitLab CI/CD configuration in `.gitlab-ci.yml` for automated testing, building, and deployment.

### Pipeline Stages

1. **Test**: Run unit and integration tests
2. **Build**: Build the application and create a Docker image
3. **Deploy**: Deploy the application to the target environment

### Environment Variables

Set the following environment variables in GitLab CI/CD settings:

- `CI_REGISTRY`: Docker registry URL
- `CI_REGISTRY_USER`: Docker registry username
- `CI_REGISTRY_PASSWORD`: Docker registry password
- `KUBE_CONFIG`: Base64-encoded Kubernetes configuration
- `VITE_API_URL`: API URL for the target environment
- `VITE_AZURE_CLIENT_ID`: Azure client ID
- `VITE_AZURE_TENNANT_ID`: Azure tenant ID
- `VITE_REDIRECT_URI`: Redirect URI for the target environment

### Manual Deployment

To manually trigger a deployment:

1. Go to the GitLab project
2. Navigate to CI/CD > Pipelines
3. Click "Run Pipeline"
4. Select the branch and environment
5. Click "Run Pipeline"

## Monitoring and Logging

### Application Monitoring

The application can be monitored using various tools:

- **Performance Monitoring**: Use browser developer tools or Lighthouse for performance metrics
- **Error Tracking**: Integrate with Sentry or similar services for error tracking
- **User Analytics**: Integrate with Google Analytics or similar services for user behavior tracking

### Server Monitoring

Monitor the server using tools like:

- **Prometheus**: For metrics collection
- **Grafana**: For metrics visualization
- **ELK Stack**: For log aggregation and analysis

### Kubernetes Monitoring

Monitor Kubernetes resources using:

- **Prometheus Operator**: For Kubernetes metrics
- **Kubernetes Dashboard**: For cluster visualization
- **Fluentd**: For log collection

## Backup and Recovery

### Application Backup

- **Source Code**: Use Git for version control and backup
- **Environment Configuration**: Store environment variables in a secure location
- **Build Artifacts**: Archive build artifacts for rollback purposes

### Database Backup

If the application uses a database:

- **Regular Backups**: Schedule regular database backups
- **Point-in-Time Recovery**: Configure point-in-time recovery if supported
- **Backup Verification**: Regularly verify backup integrity

### Disaster Recovery

Prepare a disaster recovery plan:

1. **Identify Critical Components**: Identify components that require backup
2. **Define Recovery Procedures**: Document steps for recovery
3. **Test Recovery**: Regularly test recovery procedures
4. **Document Contact Information**: Maintain a list of contacts for emergency situations

## Troubleshooting

### Common Issues

#### Application Not Loading

- Check if the web server is running
- Verify that the build files are correctly deployed
- Check browser console for JavaScript errors
- Verify that environment variables are correctly set

#### Authentication Issues

- Verify Azure AD configuration
- Check if the redirect URI is correctly set
- Ensure that the application has the necessary permissions

#### API Connection Issues

- Verify that the API URL is correctly set
- Check if the API server is running
- Verify network connectivity between the application and API
- Check for CORS issues

### Logs

Check logs for troubleshooting:

- **Web Server Logs**: Check Nginx or Apache logs
- **Application Logs**: Check browser console logs
- **Container Logs**: Check Docker logs
- **Kubernetes Logs**: Check pod logs

```bash
# Nginx logs
sudo tail -f /var/log/nginx/error.log

# Docker logs
docker logs hrms-web

# Kubernetes logs
kubectl logs -f deployment/hrms-web -n hrms-prod
```

### Support

If you encounter issues that you cannot resolve, contact the development team:

- **Email**: dev-team@example.com
- **Slack**: #hrms-support channel
- **Issue Tracker**: Create an issue in the GitLab project