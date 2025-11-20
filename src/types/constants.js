// API endpoints configuration
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    PROFILE: '/auth/profile',
    LOGOUT: '/auth/logout',
    OAUTH_AUTHORIZE: (provider) => `/auth/oauth/authorize/${provider}`,
    OAUTH_LOGIN: (provider) => `/auth/oauth/login/${provider}`,
    OAUTH_CALLBACK: (provider) => `/auth/oauth/callback/${provider}`,
  },
  ENGINES: {
    LIST: '/instances/catalog',
    AVAILABILITY: '/instances/available-engines',
  },
  DATABASES: {
    LIST_USER: (userId) => `/instances/user/${userId}`,
    CREATE: '/instances',
    GET: (id) => `/instances/${id}`,
    UPDATE: (id) => `/instances/${id}`,
    DELETE: (id) => `/instances/${id}`,
    SUSPEND: (id) => `/instances/${id}/suspend`,
    RESUME: (id) => `/instances/${id}/resume`,
    ROTATE_PASSWORD: (id) => `/instances/${id}/rotate-password`,
    DOWNLOAD_PDF: (id) => `/instances/${id}/credentials-pdf`,
  },
  // Using DATABASES endpoints now - mapped to /instances
  INSTANCES: {
    LIST_USER: (userId) => `/instances/user/${userId}`,
    CREATE: '/instances',
    GET: (id) => `/instances/${id}`,
    UPDATE: (id) => `/instances/${id}`,
    DELETE: (id) => `/instances/${id}`,
    SUSPEND: (id) => `/instances/${id}/suspend`,
    RESUME: (id) => `/instances/${id}/resume`,
    ROTATE_PASSWORD: (id) => `/instances/${id}/rotate-password`,
    DOWNLOAD_PDF: (id) => `/instances/${id}/credentials-pdf`,
  },
  PLANS: {
    LIST: '/plans',
    CURRENT: '/plans/current',
  },
  PAYMENTS: {
    CREATE_PREFERENCE: '/payments/create-preference',
    HISTORY: '/payments/history',
  },
}

export const INSTANCE_STATUS = {
  CREATING: 'CREATING',
  RUNNING: 'RUNNING',
  SUSPENDED: 'SUSPENDED',
  DELETED: 'DELETED',
}

export const DATABASE_STATUS = INSTANCE_STATUS

export const PLAN_TYPES = {
  FREE: 'FREE',
  STANDARD: 'STANDARD',
  PREMIUM: 'PREMIUM',
}

export const ENGINES = {
  MYSQL: 'MySQL',
  POSTGRESQL: 'PostgreSQL',
  MONGODB: 'MongoDB',
  REDIS: 'Redis',
  CASSANDRA: 'Cassandra',
  SQLSERVER: 'SQL Server',
}
