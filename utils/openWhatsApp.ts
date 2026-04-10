export function openWhatsApp(phoneNumber: string, message: string) {
  const encodedMessage = encodeURIComponent(message);
  const waUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}
