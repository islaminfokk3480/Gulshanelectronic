// WhatsApp utility for Buy Now and Contact
const WHATSAPP_NUMBER = '923012609840';

export const generateBuyNowMessage = (product) => {
  const message = `Assalam-o-Alaikum,\n\nI want to order this product.\n\nProduct:\n${product.name}\n\nPrice:\nRs ${product.discountPrice || product.price}\n\nPlease confirm availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const generateEnquiryMessage = (text = '') => {
  const message = text || 'Assalam-o-Alaikum, I have an inquiry about your products.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}`;
export const PHONE_NUMBER = '+92 301 2609840';
export const PHONE_LINK = 'tel:+923012609840';
