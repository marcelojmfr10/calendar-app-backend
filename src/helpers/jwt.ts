import jwt from "jsonwebtoken";

export interface TokenPayload {
  uid: string;
  name: string;
}

export const generateJWT = (uid: string, name: string): Promise<string> => {
  return new Promise((resolve, reject) => {
    const payload: TokenPayload = {
      uid,
      name,
    };

    jwt.sign(
      payload,
      process.env.SECRET_JWT_SEED,
      {
        expiresIn: "2h",
      },
      (err, token) => {
        if (err || !token) {
          console.log(err);
          return reject("No se pudo generar el token");
        }

        resolve(token);
      },
    );
  });
};
