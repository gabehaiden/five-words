import qrcode from 'qrcode'

export function generateQRCode(text: string) {
  return qrcode.toDataURL(text)
}