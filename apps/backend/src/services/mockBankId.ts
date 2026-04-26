export function generateMockQRData(sessionId: string, counter: number): string {
  const timestamp = Date.now();
  return `mock-bankid://session/${sessionId}?counter=${counter}&ts=${timestamp}`;
}
