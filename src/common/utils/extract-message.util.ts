// extract a message given a response
export function extractMessage(res: unknown): string {
  if (typeof res === 'string') return res;

  if (typeof res === 'object' && res !== null) {
    const message = (res as any).message;

    // join messages to a single string
    if (Array.isArray(message)) return message.join(', ');
    if (typeof message === 'string') return message;
  }

  return 'Unknown error';
}
