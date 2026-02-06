import type { AppConfig } from '@/lib/types'

const localStorageItemKey = 'chromadb-admin-config'

const defaultConfig: AppConfig = {
  connectionString: '',
  currentCollection: '',
  authType: 'no_auth',
  token: '',
  username: '',
  password: '',
  tenant: 'default_tenant',
  database: 'default_database',
  embeddingModelUrl: '',
  embeddingModel: 'text-embedding-3-small',
}

export function getConfig(): AppConfig {
  // Guard against SSR - window doesn't exist on server
  if (typeof window === 'undefined') {
    return defaultConfig
  }

  const config = window.localStorage.getItem(localStorageItemKey)
  if (config) {
    return JSON.parse(config)
  } else {
    return defaultConfig
  }
}

export function updateConfig(config: AppConfig) {
  // Guard against SSR - window doesn't exist on server
  if (typeof window === 'undefined') {
    return
  }

  const stringValue = JSON.stringify(config)
  return window.localStorage.setItem(localStorageItemKey, stringValue)
}

export function updateConnectionString(connectionString: string) {
  // Guard against SSR - window doesn't exist on server
  if (typeof window === 'undefined') {
    return
  }

  const config = getConfig()
  const newConfig = {
    ...config,
    connectionString,
  }
  return updateConfig(newConfig)
}
