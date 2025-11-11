export default () => ({
  app: {
    port: parseInt(process.env.PORT ?? '3000', 10),
    globalPrefix: process.env.GLOBAL_PREFIX ?? 'api',
  },
  database: {
    url: process.env.DATABASE_URL ?? 'postgresql://user:password@localhost:5432/zamli',
  },
  auth: {
    jwtSecret: process.env.JWT_SECRET ?? 'change-this-secret',
    jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '1d',
    bcryptSaltOrRounds: parseInt(process.env.BCRYPT_ROUNDS ?? '10', 10),
  },
});

