import { NextFunction, Request, Response } from "express";
import { sessionStore } from "../services/sessionStore.js";
import { Session } from "../types.js";

export interface RequestWithSession extends Request {
  session: Session;
}

export function requireCurrentSession(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const sessionId = req.cookies?.sessionId as string | undefined;
  if (!sessionId) {
    return res.status(404).json({
      error: "Session not found",
    });
  }

  const session = sessionStore.getSession(sessionId);
  if (!session) {
    return res.status(404).json({
      error: "Session not found",
    });
  }

  (req as RequestWithSession).session = session;
  next();
}
