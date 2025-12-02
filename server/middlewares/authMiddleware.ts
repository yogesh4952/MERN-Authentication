import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.authtoken;

  if (!token) return res.status(401).json({ message: 'Not Authenticated' });
  try {
    const secret = process.env.JWT_SECRET as string;
    const decoded = jwt.verify(token, secret) as jwt.JwtPayload;
    req.user = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Invalid Token' });
  }
};
