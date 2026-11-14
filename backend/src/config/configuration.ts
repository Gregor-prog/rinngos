export default () => {
  const secret = process.env.JWT_SECRET;
  const refreshSecret = process.env.JWT_REFRESH_SECRET;
  if (!secret || !refreshSecret || secret.length < 32 || refreshSecret.length < 32 || secret === refreshSecret || /rinngos_|change.?me|example/i.test(secret + refreshSecret)) {
    throw new Error('Set distinct JWT_SECRET and JWT_REFRESH_SECRET values of at least 32 characters. Generate random values; example secrets are not accepted.');
  }
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required.');
  const origins = (process.env.CORS_ORIGIN || 'http://localhost:3002,http://localhost:3001').split(',').map((value) => value.trim()).filter(Boolean);
  if (origins.includes('*')) throw new Error('CORS_ORIGIN must list explicit trusted origins.');
  return ({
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
    secret,
    expiresIn: process.env.JWT_EXPIRATION || '1d',
    refreshSecret,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRATION || '7d',
  },
  bootstrap: { adminToken: process.env.ADMIN_BOOTSTRAP_TOKEN },
  throttler: {
    ttl: parseInt(process.env.THROTTLE_TTL || '60', 10),
    limit: parseInt(process.env.THROTTLE_LIMIT || '60', 10),
  },
  cors: {
    origin: origins,
  },
  });
};
