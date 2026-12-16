declare namespace NodeJS {
  interface ProcessEnv {
    DB_CNN: string;
    MONGO_DB_NAME: string;
    SECRET_JWT_SEED: string;
    PORT: string;
  }
}
