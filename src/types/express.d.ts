declare namespace Express {
  // set by the validateJWT middleware
  interface Request {
    uid?: string;
    name?: string;
  }
}
