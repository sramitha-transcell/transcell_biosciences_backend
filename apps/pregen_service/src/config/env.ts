import { loadServiceEnv } from '@transcell-backend/shared-utils';

interface GlobalEnvConfig {
    PORT: number;
    DB_CONNECTION_STRING: string;
    JWT_SECRET: string;
    EXPIRY_TIME: string;
    SSO_ENCRYPTION_KEY: string;
    THIRD_PARTY_API_URL: string;
    THIRD_PARTY_API_KEY: string;
    BUCKET_NAME: string;
    BUCKET_ACCESS_URL: string;
    BUCKET_CREDENTIALS: Object;
}

export let GlobalEnv: GlobalEnvConfig = loadServiceEnv<GlobalEnvConfig>('pregen_service');

export function setEnv(env_data: Partial<GlobalEnvConfig>) {
    GlobalEnv = { ...GlobalEnv, ...env_data };
}
