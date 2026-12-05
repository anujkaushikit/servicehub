
import Joi from 'joi'
import { ENVIRONMENTS } from './environment.js'

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid(...Object.values(ENVIRONMENTS))
    .default(ENVIRONMENTS.DEVELOPMENT),

  PORT: Joi.number()
    .port()
    .default(3000),

  API_PREFIX: Joi.string()
    .default('api/v1'),

  FRONTEND_URL: Joi.string()
    .uri()
    .default('http://localhost:5173'),

  DATABASE_URL: Joi.string()
    .required(),

  JWT_ACCESS_SECRET: Joi.string()
    .min(64)
    .required(),

  JWT_ACCESS_EXPIRES_IN: Joi.string()
    .default('15m'),

  JWT_REFRESH_SECRET: Joi.string()
    .min(64)
    .required(),

  JWT_REFRESH_EXPIRES_IN: Joi.string()
    .default('7d'),
})
