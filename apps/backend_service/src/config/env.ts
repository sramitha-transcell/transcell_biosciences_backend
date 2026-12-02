import { loadServiceEnv } from '@transcell-backend/shared-utils';

interface GlobalEnvConfig {
    PORT: number;
    DB_CONNECTION_STRING: string;
    JWT_SECRET: string;
    EXPIRY_TIME: string;
    SSO_ENCRYPTION_KEY: string;
    GMAIL_EMAIL: string;
    GMAIL_APP_PASSWORD: string;
    OTP_EXPIRY_MINUTES: number;
    DEFAULT_OTP: string;
    RAZOR_PAY_KEY_ID: string;
    RAZOR_PAY_KEY_SECRET: string;
}

export let GlobalEnv: GlobalEnvConfig = loadServiceEnv<GlobalEnvConfig>('backend_service');

export function setEnv(env_data: Partial<GlobalEnvConfig>) {
    GlobalEnv = { ...GlobalEnv, ...env_data };
}
