
export default () => ({
  app: {
    environment: process.env.NODE_ENV,
    port: Number(process.env.PORT ?? 3000),
    apiPrefix: process.env.API_PREFIX ?? 'api/v1',
    frontendUrl:
      process.env.FRONTEND_URL ?? 'http://localhost:5173',
  },

  database: {
    url: process.env.DATABASE_URL,
  },

  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET,
    accessExpiresIn:
      process.env.JWT_ACCESS_EXPIRES_IN ?? '15m',

    refreshSecret: process.env.JWT_REFRESH_SECRET,
    refreshExpiresIn:
      process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
  },
})
