"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const isProduction = process.env.NODE_ENV === 'production';
function requireEnv(name) {
    const value = process.env[name];
    if (!value && isProduction) {
        throw new Error(`${name} must be set in production`);
    }
    return value;
}
exports.default = () => ({
    port: parseInt(process.env.PORT || '4000', 10),
    database: {
        url: process.env.DATABASE_URL,
    },
    redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
        password: process.env.REDIS_PASSWORD || '',
    },
    jwt: {
        secret: requireEnv('JWT_SECRET') || 'development-only-jwt-secret',
        expiresIn: process.env.JWT_EXPIRATION || '1d',
        refreshSecret: requireEnv('JWT_REFRESH_SECRET') || 'development-only-refresh-secret',
        refreshExpiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d',
    },
    bootstrap: {
        adminToken: process.env.ADMIN_BOOTSTRAP_TOKEN,
    },
    throttler: {
        ttl: parseInt(process.env.THROTTLE_TTL || '60', 10),
        limit: parseInt(process.env.THROTTLE_LIMIT || '60', 10),
    },
    cors: {
        origin: (process.env.CORS_ORIGIN || 'http://localhost:3000,http://localhost:4000').split(','),
    },
});
//# sourceMappingURL=configuration.js.map