// Azure Bicep Infrastructure Provisioning Template for SmartRoad AI
param location string = 'southindia'
param appName string = 'smartroad-ai'
param environment string = 'prod'

// PostgreSQL Flexible Server with PostGIS Extension
resource postgresServer 'Microsoft.DBforPostgreSQL/flexibleServers@2023-03-01-preview' = {
  name: '${appName}-pg-${environment}'
  location: location
  sku: {
    name: 'Standard_B2s'
    tier: 'Burstable'
  }
  properties: {
    version: '15'
    administratorLogin: 'smartadmin'
    administratorLoginPassword: 'ComplexSecretPassword2026!'
    storage: {
      storageSizeGB: 32
    }
  }
}

resource postgresDb 'Microsoft.DBforPostgreSQL/flexibleServers/databases@2023-03-01-preview' = {
  parent: postgresServer
  name: 'smartroad_db'
}

// Azure Container Apps Environment
resource containerEnv 'Microsoft.App/managedEnvironments@2023-05-01' = {
  name: '${appName}-env-${environment}'
  location: location
  properties: {
    zoneRedundant: false
  }
}

// FastAPI Backend Container App
resource backendApp 'Microsoft.App/containerApps@2023-05-01' = {
  name: '${appName}-backend'
  location: location
  properties: {
    managedEnvironmentId: containerEnv.id
    configuration: {
      ingress: {
        external: true
        targetPort: 8000
      }
    }
    template: {
      containers: [
        {
          name: 'backend'
          image: 'smartroadacr.azurecr.io/backend:latest'
          resources: {
            cpu: json('1.0')
            memory: '2.0Gi'
          }
        }
      ]
    }
  }
}

// Next.js Frontend Container App
resource frontendApp 'Microsoft.App/containerApps@2023-05-01' = {
  name: '${appName}-frontend'
  location: location
  properties: {
    managedEnvironmentId: containerEnv.id
    configuration: {
      ingress: {
        external: true
        targetPort: 3000
      }
    }
    template: {
      containers: [
        {
          name: 'frontend'
          image: 'smartroadacr.azurecr.io/frontend:latest'
          resources: {
            cpu: json('0.5')
            memory: '1.0Gi'
          }
        }
      ]
    }
  }
}
