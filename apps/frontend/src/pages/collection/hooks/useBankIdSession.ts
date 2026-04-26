import { useEffect, useState } from "react";
import {
  getCurrentSessionStatus,
  getQRData,
  mockAuthenticate,
  mockFailAuthentication,
  SessionStatus,
} from "../../../api/client";

interface UseBankIdSessionOptions {
  onCompleted: () => void;
}

export function useBankIdSession({ onCompleted }: UseBankIdSessionOptions) {
  const [qrData, setQrData] = useState("");
  const [status, setStatus] = useState<SessionStatus>("PENDING");
  const [loading, setLoading] = useState(false);
  const [qrError, setQrError] = useState("");
  const [statusError, setStatusError] = useState("");
  const isTerminal = status === "COMPLETED" || status === "FAILED";

  useEffect(() => {
    if (isTerminal) return;

    const fetchQRData = async () => {
      try {
        const data = await getQRData();
        setQrData(data.qrData);
        setQrError("");
      } catch (err) {
        setQrError("Failed to load QR code");
      }
    };

    fetchQRData();
    const qrInterval = setInterval(fetchQRData, 2000);

    return () => clearInterval(qrInterval);
  }, [isTerminal]);

  useEffect(() => {
    if (isTerminal) return;

    const statusInterval = setInterval(async () => {
      try {
        const data = await getCurrentSessionStatus();
        setStatus(data.status);

        if (data.status === "COMPLETED") {
          setLoading(false);
          clearInterval(statusInterval);
          onCompleted();
        } else if (data.status === "FAILED") {
          setLoading(false);
          setStatusError("Authentication failed. Start a new collection to try again.");
          clearInterval(statusInterval);
        } else {
          setStatusError("");
        }
      } catch (err) {
        setLoading(false);
        setStatusError("Could not check BankID status. Retrying...");
      }
    }, 2000);

    return () => clearInterval(statusInterval);
  }, [isTerminal, onCompleted]);

  const authenticate = async () => {
    setLoading(true);
    setStatusError("");

    try {
      await mockAuthenticate();
    } catch (err) {
      setStatusError(err instanceof Error ? err.message : "Authentication failed");
      setLoading(false);
    }
  };

  const failAuthentication = async () => {
    setLoading(true);
    setStatusError("");

    try {
      const data = await mockFailAuthentication();
      setStatus(data.status);
      setStatusError("Authentication failed. Start a new collection to try again.");
    } catch (err) {
      setStatusError(
        err instanceof Error ? err.message : "Failed to simulate authentication failure"
      );
    } finally {
      setLoading(false);
    }
  };

  return {
    authenticate,
    error: statusError || qrError,
    failAuthentication,
    loading,
    qrData,
    status,
  };
}
