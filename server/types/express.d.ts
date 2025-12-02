import express from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: string; // or whatever type you store (id, full user object, etc.)
    }
  }
}
