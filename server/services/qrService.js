import QRCode from 'qrcode';
import crypto from 'crypto';

export const qrService = {
  // Generate a dynamic QR token for an event session
  generateSessionToken(eventId, type) {
    const timestamp = Date.now();
    const rawString = `${eventId}_${type}_${timestamp}_${crypto.randomBytes(4).toString('hex')}`;
    const token = crypto.createHash('sha256').update(rawString).digest('hex').substring(0, 16);
    return `VOLUNTRA_QR:${eventId}:${type}:${token}`;
  },

  // Generate Data URL for QR Code
  async generateQRCodeDataUrl(text) {
    try {
      return await QRCode.toDataURL(text, {
        errorCorrectionLevel: 'H',
        margin: 2,
        width: 300,
        color: {
          dark: '#1E293B',
          light: '#FFFFFF'
        }
      });
    } catch (err) {
      console.error('[QRService] Error generating QR code:', err);
      throw err;
    }
  },

  // Validate QR token format & event match
  validateToken(scannedToken, eventId, expectedType) {
    if (!scannedToken || typeof scannedToken !== 'string') return false;
    const parts = scannedToken.split(':');
    if (parts.length < 4 || parts[0] !== 'VOLUNTRA_QR') return false;
    const [_, tokenEventId, tokenType] = parts;
    return tokenEventId === eventId.toString() && (expectedType ? tokenType === expectedType : true);
  }
};
