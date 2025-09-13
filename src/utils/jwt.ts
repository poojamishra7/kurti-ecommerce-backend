import jwt, {SignOptions} from "jsonwebtoken";
import { env } from "../config/env";

export function signAccessToken(payload: object) {
  const options: SignOptions = { expiresIn: env.JWT_ACCESS_EXPIRES };
  return jwt.sign(payload, env.JWT_ACCESS_SECRET as string, options);
}
export function signRefreshToken(payload: object) {
  const options: SignOptions = { expiresIn: env.JWT_REFRESH_EXPIRES };
  return jwt.sign(payload, env.JWT_REFRESH_SECRET as string, options);
}
export function verifyAccessToken(token: string) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET) as any;
}
export function verifyRefreshToken(token: string) {
  return jwt.verify(token, env.JWT_REFRESH_SECRET) as any;
}
