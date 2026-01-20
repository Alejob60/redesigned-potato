# 🚀 DESPLIEGUE ORBITAL PRIME - ARQUITECTURA HÍBRIDA AZURE/GCP

## 📋 ARQUITECTURA GENERAL

### Componentes Principales:
- **Azure Function App** (Linux, Python 3.9)
- **Google Cloud Function** (Python 3.9) 
- **Azure Key Vault** / **GCP Secret Manager** para secretos
- **Azure Application Insights** / **GCP Cloud Monitoring** para observabilidad
- **CI/CD automatizado** con GitHub Actions y Cloud Build

## ☁️ DESPLIEGUE EN AZURE

### 1. Prerrequisitos Azure
```bash
# Instalar Azure CLI
curl -sL https://aka.ms/InstallAzureCLIDeb | sudo bash

# Login
az login

# Crear grupo de recursos
az group create --name orbital-prime-rg --location eastus
```

### 2. Despliegue con ARM Template
```bash
# Validar template
az deployment group validate \
  --resource-group orbital-prime-rg \
  --template-file azure/arm-template.json \
  --parameters azure/parameters.json

# Desplegar infraestructura
az deployment group create \
  --resource-group orbital-prime-rg \
  --template-file azure/arm-template.json \
  --parameters azure/parameters.json
```

### 3. Configurar Secretos en Key Vault
```bash
# Obtener nombre del Key Vault del output
KEY_VAULT_NAME=$(az deployment group show \
  --resource-group orbital-prime-rg \
  --name <deployment-name> \
  --query properties.outputs.keyVaultName.value \
  --output tsv)

# Agregar secretos
az keyvault secret set \
  --vault-name $KEY_VAULT_NAME \
  --name "APP-SECRET-KEY" \
  --value "sk_prod_very_secure_key_$(openssl rand -hex 32)"

az keyvault secret set \
  --vault-name $KEY_VAULT_NAME \
  --name "LEDGER-CONNECTION-STRING" \
  --value "production-blockchain-connection-string"

az keyvault secret set \
  --vault-name $KEY_VAULT_NAME \
  --name "STORAGE-ACCOUNT-KEY" \
  --value "production-storage-key"
```

### 4. Configurar GitHub Actions
1. Crear Service Principal:
```bash
az ad sp create-for-rbac \
  --name "github-orbital" \
  --role contributor \
  --scopes /subscriptions/{subscription-id}/resourceGroups/orbital-prime-rg \
  --sdk-auth
```

2. Agregar secretos en GitHub:
   - `AZURE_CREDENTIALS`: Output del comando anterior
   - `AZURE_FUNCTIONAPP_NAME`: Nombre de la Function App
   - `AZURE_FUNCTIONAPP_PUBLISH_PROFILE`: Profile de publicación

## ☁️ DESPLIEGUE EN GCP

### 1. Prerrequisitos GCP
```bash
# Instalar gcloud CLI
curl https://sdk.cloud.google.com | bash
exec -l $SHELL

# Inicializar
gcloud init

# Habilitar APIs necesarias
gcloud services enable \
  cloudfunctions.googleapis.com \
  secretmanager.googleapis.com \
  cloudbuild.googleapis.com \
  compute.googleapis.com
```

### 2. Configurar Terraform
```bash
cd gcp

# Inicializar Terraform
terraform init

# Planear despliegue
terraform plan \
  -var="project_id=TU_PROJECT_ID" \
  -var="region=us-central1" \
  -var="environment=prod"

# Aplicar despliegue
terraform apply \
  -var="project_id=TU_PROJECT_ID" \
  -var="region=us-central1" \
  -var="environment=prod" \
  -auto-approve
```

### 3. Configurar Secret Manager
```bash
# Crear secretos manualmente o mediante Terraform
gcloud secrets create orbital-api-key-prod \
  --replication-policy="automatic"

echo -n "sk_prod_very_secure_key_$(openssl rand -hex 32)" | \
  gcloud secrets versions add orbital-api-key-prod \
  --data-file=-
```

### 4. Configurar Cloud Build
```bash
# Crear trigger de Cloud Build
gcloud builds triggers create github \
  --name="orbital-blindpipe-trigger" \
  --repo-name="orbital-blind-pipe-core" \
  --branch-pattern="^main$" \
  --build-config="gcp/cloudbuild.yaml"
```

## 🔧 CONFIGURACIÓN POST-DESPLIEGUE

### 1. Verificar Endpoints
```bash
# Azure
AZURE_FUNCTION_URL=$(az functionapp show \
  --name orbital-blindpipe-prod \
  --resource-group orbital-prime-rg \
  --query defaultHostName \
  --output tsv)

echo "Azure Endpoint: https://$AZURE_FUNCTION_URL/api/anonymize"

# GCP
GCP_FUNCTION_URL=$(gcloud functions describe orbital-blindpipe-prod \
  --region us-central1 \
  --format="value(httpsTrigger.url)")

echo "GCP Endpoint: $GCP_FUNCTION_URL"
```

### 2. Pruebas de Producción
```bash
# Obtener API Key
API_KEY=$(az keyvault secret show \
  --vault-name $KEY_VAULT_NAME \
  --name "APP-SECRET-KEY" \
  --query value \
  --output tsv)

# Prueba Azure
curl -X POST "https://$AZURE_FUNCTION_URL/api/anonymize" \
  -H "x-api-key: $API_KEY" \
  -H "x-client-id: PROD_CLIENT" \
  -H "Content-Type: image/jpeg" \
  --data-binary "@test_image.jpg"

# Prueba GCP
curl -X POST "$GCP_FUNCTION_URL" \
  -H "x-api-key: $API_KEY" \
  -H "x-client-id: PROD_CLIENT" \
  -H "Content-Type: image/jpeg" \
  --data-binary "@test_image.jpg"
```

## 🛡️ SEGURIDAD Y MONITOREO

### Azure Security Center Recommendations:
- Enable DDoS Protection Standard
- Configure Network Security Groups
- Enable Azure Defender for App Service

### GCP Security:
- Enable Cloud Armor policies
- Configure VPC Service Controls
- Set up Identity and Access Management (IAM)

### Observabilidad:
```bash
# Azure Monitor queries
az monitor app-insights query \
  --app orbital-monitoring \
  --analytics-query "
    requests
    | where timestamp > ago(1h)
    | summarize count() by resultCode, bin(timestamp, 5m)
  "

# GCP Cloud Monitoring
gcloud monitoring dashboards create \
  --config-from-file=gcp/dashboard-config.json
```

## 🔄 CI/CD WORKFLOW

### Desarrollo → Staging → Producción:
1. **Feature Branch**: Tests automáticos en PR
2. **Develop Branch**: Despliegue en staging
3. **Main Branch**: Despliegue en producción

### Variables de Entorno por Ambiente:
```bash
# .env.staging
APP_SECRET_KEY=sk_staging_$(openssl rand -hex 32)
ENVIRONMENT=staging

# .env.production  
APP_SECRET_KEY=sk_prod_$(openssl rand -hex 32)
ENVIRONMENT=production
```

## 💰 COSTOS ESTIMADOS

### Azure (B1 Plan):
- Function App: ~$12/mes
- Storage Account: ~$2/mes
- Key Vault: ~$3/mes
- Application Insights: ~$5/mes
- **Total estimado**: ~$22/mes

### GCP (Cloud Functions):
- Requests: ~$0.40 por millón
- Compute Time: ~$0.0000025/100ms/GB
- Storage: ~$0.026/GB/mes
- **Total estimado**: Variable según uso

## 🆘 TROUBLESHOOTING

### Problemas Comunes:

1. **401 Unauthorized**:
   ```bash
   # Verificar secretos
   az keyvault secret show --vault-name $KV_NAME --name APP-SECRET-KEY
   ```

2. **Function timeout**:
   ```bash
   # Aumentar timeout en host.json
   "functionTimeout": "00:02:00"
   ```

3. **Cold start delays**:
   - Usar Premium plan en Azure
   - Aumentar memory allocation
   - Implementar warm-up triggers

---
*Generado por tu IA personal - Orbital Prime Deployment Guide*