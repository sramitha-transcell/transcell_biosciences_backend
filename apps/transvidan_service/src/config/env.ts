import { loadServiceEnv } from '@transcell-backend/shared-utils';

interface GlobalEnvConfig {
    PORT: number;
    DB_CONNECTION_STRING: string;
    JWT_SECRET: string;
    EXPIRY_TIME: string;
    SSO_ENCRYPTION_KEY: string;
}

export let GlobalEnv: GlobalEnvConfig = loadServiceEnv<GlobalEnvConfig>('transvidan_service');

export function setEnv(env_data: Partial<GlobalEnvConfig>) {
    GlobalEnv = { ...GlobalEnv, ...env_data };
}
