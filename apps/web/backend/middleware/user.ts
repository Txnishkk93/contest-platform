import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";

export function userMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: "Token missing" });
  }

  const token = authHeader.split(" ")[1]; // Bearer <token>

  try {
    const decoded = jwt.verify(
      token,
      process.env.USER_JWT_PASSWORD!
    ) as JwtPayload;

    if (decoded.userId) {
      req.userId = decoded.userId as string;
      next();
    } else {
      return res.status(403).json({ message: "Invalid token" });
    }
  } catch (e) {
    return res.status(403).json({ message: "Invalid token" });
  }
}
