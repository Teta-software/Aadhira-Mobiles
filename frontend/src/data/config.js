// ============================================================
// SHOP CONFIGURATION - Edit these values to customize
// ============================================================
export const SHOP_CONFIG = {
  name: "The Aadhira Mobiles",
  phone: "+91  93450 10657",
  whatsapp: "9345010657",
  email: "theaadhiramobiles22@gmail.com",
  address: "27, OMR Rd, Kannagapattu, Thiruporur, Tamil Nadu 603110",
  lat: 12.7304,
  lng: 80.189,
  serviceRadius: 12, // kilometers
  hours: {
    weekdays: "8:30 AM – 9:30 PM",
    saturday: "8:30 AM – 9:30 PM",
    sunday: "8:30 AM – 9:30 PM",
  },
  mapZoom: 17,
};

export const WHATSAPP_URL = `https://wa.me/${SHOP_CONFIG.whatsapp}`;
export const CALL_URL = `tel:${SHOP_CONFIG.phone}`;
