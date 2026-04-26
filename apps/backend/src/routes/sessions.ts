import { CookieOptions, Router, Request, Response } from "express";
import { sessionStore } from "../services/sessionStore.js";
import { getMockInvestmentData } from "../services/mockInvestments.js";
import { generateMockQRData } from "../services/mockBankId.js";
import { validateSwedishPersonalNumber } from "../utils/validation.js";
import {
  RequestWithSession,
  requireCurrentSession,
} from "../middleware/currentSession.js";

const router: ReturnType<typeof Router> = Router();
const sessionCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
};

// Session lifecycle
router.post("/", (req: Request, res: Response) => {
  const { personalNumber } = req.body;

  if (!personalNumber || typeof personalNumber !== "string") {
    return res.status(400).json({
      error: "Missing or invalid personalNumber",
    });
  }

  if (!validateSwedishPersonalNumber(personalNumber)) {
    return res.status(400).json({
      error: "Invalid Swedish personal number format",
    });
  }

  const session = sessionStore.createSession(personalNumber);

  res.cookie("sessionId", session.id, {
    ...sessionCookieOptions,
    maxAge: 5 * 60 * 1000,
  });

  res.status(201).json({
    sessionId: session.id,
    status: session.status,
  });
});

router.get("/current/status", requireCurrentSession, (req: Request, res: Response) => {
  const { session } = req as RequestWithSession;
  res.json({
    status: session.status,
  });
});

router.post("/current/clear", (req: Request, res: Response) => {
  const sessionId = req.cookies?.sessionId as string | undefined;
  if (sessionId) {
    sessionStore.deleteSession(sessionId);
  }

  res.clearCookie("sessionId", sessionCookieOptions);
  res.status(204).send();
});

// BankID simulation
router.get("/current/qr", requireCurrentSession, (req: Request, res: Response) => {
  const { session } = req as RequestWithSession;

  const counter = sessionStore.incrementQRCounter(session.id);
  const qrData = generateMockQRData(session.id, counter);

  res.json({
    qrData,
    qrCounter: counter,
  });
});

router.post("/current/mock-authenticate", requireCurrentSession, (req: Request, res: Response) => {
  const { session } = req as RequestWithSession;
  sessionStore.updateSessionStatus(session.id, "AUTHENTICATED");

  setTimeout(() => {
    sessionStore.updateSessionStatus(session.id, "COMPLETED");
  }, 1500);

  const updatedSession = sessionStore.getSession(session.id);
  res.json({
    status: updatedSession!.status,
  });
});

router.post("/current/mock-fail", requireCurrentSession, (req: Request, res: Response) => {
  const { session } = req as RequestWithSession;
  const updatedSession = sessionStore.updateSessionStatus(session.id, "FAILED");
  res.json({
    status: updatedSession!.status,
  });
});

// Investment data
router.get("/current/investments", requireCurrentSession, (req: Request, res: Response) => {
  const { session } = req as RequestWithSession;

  if (session.status !== "COMPLETED") {
    return res.status(409).json({
      error: "Session not completed",
      status: session.status,
    });
  }

  const investments = getMockInvestmentData();
  res.json(investments);
});

export default router;
