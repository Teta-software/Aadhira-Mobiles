// Calculate distance between two lat/lng points using Haversine formula
export function calculateDistance(lat1, lng1, lat2, lng2) {
  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return deg * (Math.PI / 180);
}

export function getLocationLink(lat, lng) {
  return `https://www.google.com/maps?q=${lat},${lng}`;
}
// Placeholder for future email integration
export async function sendBookingEmail(formData) {
  // TODO: Integrate with EmailJS, Resend, or backend API
  console.log("Email integration placeholder:", formData);
  // Example: await emailjs.send(serviceId, templateId, formData, publicKey);
  return { success: false, message: "Email integration not yet configured" };
}

export function buildWhatsAppMessage(data) {
  const locationText =
    data.lat && data.lng
      ? `Location: ${getLocationLink(data.lat, data.lng)}`
      : "Location: Not provided";

  return encodeURIComponent(
    `*New Repair Booking - The Aadhira Mobiles*\n` +
      `------------------------------\n` +
      `Customer: ${data.name}\n` +
      `Mobile: ${data.phone}\n` +
      `Device: ${data.brand} ${data.model}\n` +
      `Problem: ${data.problemType}\n` +
      `Description: ${data.description || "Not provided"}\n` +
      `Service Type: ${data.serviceType}\n` +
      `Preferred Time: ${data.preferredTime}\n` +
      `${locationText}\n` +
      `------------------------------\n` +
      `Please confirm the booking at your earliest convenience. Thank you!`
  );
}
