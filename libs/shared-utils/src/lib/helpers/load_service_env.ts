import fs from 'fs';
import path from 'path';

function findEnvJsonPath(): string {
    if (process.env.ENV_FILE_PATH) {
        const explicitPath = path.resolve(process.env.ENV_FILE_PATH);
        if (fs.existsSync(explicitPath)) {
            return explicitPath;
        }
        throw new Error(`ENV_FILE_PATH does not exist: ${explicitPath}`);
    }

    const searchRoots = [process.cwd(), __dirname];
    for (const startDir of searchRoots) {
        let current = path.resolve(startDir);
        for (let i = 0; i < 6; i++) {
            const candidate = path.join(current, 'env.json');
            if (fs.existsSync(candidate)) {
                return candidate;
            }
            const parent = path.dirname(current);
            if (parent === current) break;
            current = parent;
        }
    }

    throw new Error(
        `Could not find env.json in ${process.cwd()} or parent directories. Place env.json in the project root or set ENV_FILE_PATH.`
    );
}

/**
 * Loads the configuration object for a given service from the root env.json file at runtime.
 */
export function loadServiceEnv<T>(serviceName: string): T {
    const envPath = findEnvJsonPath();
    const raw = fs.readFileSync(envPath, 'utf-8');
    const parsed = JSON.parse(raw) as Record<string, T>;

    if (!parsed[serviceName]) {
        throw new Error(`Missing "${serviceName}" configuration in ${envPath}`);
    }

    return { ...parsed[serviceName] };
}
