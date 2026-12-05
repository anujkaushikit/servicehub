
export const ENVIRONMENTS = {
  DEVELOPMENT: 'development',
  PRODUCTION: 'production',
  TEST: 'test',
} as const

export type NodeEnvironment =
  (typeof ENVIRONMENTS)[keyof typeof ENVIRONMENTS]
