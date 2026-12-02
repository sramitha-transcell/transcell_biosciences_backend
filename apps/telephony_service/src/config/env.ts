import { loadServiceEnv } from '@transcell-backend/shared-utils';

interface GlobalEnvConfig {
    PORT: number;
    DB_CONNECTION_STRING: string;
    JWT_SECRET: string;
    EXPIRY_TIME: string;
    SSO_ENCRYPTION_KEY: string;
    LIVEKIT_URL: string;
    LIVEKIT_API_KEY: string;
    LIVEKIT_API_SECRET: string;
    SUB_DOMAIN: string;
    ACCOUNT_SID: string;
    API_KEY: string;
    API_TOKEN: string;
    APP_ID: string;
    DEFAULT_FROM: string;
    PUBLIC_HOSTNAME: string;
    GEMINI_API_KEY: string;
    GEMINI_MODEL: string;
}

export let GlobalEnv: GlobalEnvConfig = loadServiceEnv<GlobalEnvConfig>('telephony_service');

export function setEnv(env_data: Partial<GlobalEnvConfig>) {
    GlobalEnv = { ...GlobalEnv, ...env_data };
}
