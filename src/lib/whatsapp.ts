import { BUSINESS } from "@/data/business";

export interface ServiceWhatsAppPayload {
  categoryName: string;
  selectedServices: string[];
  customerName: string;
  customerPhone: string;
  serviceMode?: string;
  customerLocation?: string;
  vehicleInfo?: string;
  preferredTiming?: string;
  notes?: string;
}

export interface ContactWhatsAppPayload {
  name: string;
  phone: string;
  email?: string;
  category?: string;
  customerLocation?: string;
  message: string;
}

const WHATSAPP_BASE = `https://wa.me/${BUSINESS.whatsappNumber}`;

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const text =
    customMessage?.trim() ||
    `Hello ${BUSINESS.name}, I would like to inquire about your automotive & home/mobile services in New Jersey, USA.`;
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(text)}`;
}

export function formatServiceBookingMessage(
  payload: ServiceWhatsAppPayload
): string {
  const lines: string[] = [
    `Hello ${BUSINESS.name}! I would like to book the following service(s):`,
    "",
    `Category: ${payload.categoryName}`,
    "Selected Service(s):",
    ...payload.selectedServices.map(
      (service, index) => `${index + 1}. ${service}`
    ),
    "",
    `Service Preference: ${
      payload.serviceMode?.trim() || "Home / Mobile Service (New Jersey, USA)"
    }`,
    `Location: ${
      payload.customerLocation?.trim()
        ? `${payload.customerLocation.trim()}, New Jersey, USA`
        : "New Jersey, USA"
    }`,
    `Name: ${payload.customerName.trim()}`,
    `Phone: ${payload.customerPhone.trim()}`,
  ];

  if (payload.vehicleInfo?.trim()) {
    lines.push(`Vehicle: ${payload.vehicleInfo.trim()}`);
  }

  if (payload.preferredTiming?.trim()) {
    lines.push(`Preferred Timing: ${payload.preferredTiming.trim()}`);
  }

  if (payload.notes?.trim()) {
    lines.push(`Notes: ${payload.notes.trim()}`);
  }

  lines.push("", "Please share availability and next steps. Thank you!");
  return lines.join("\n");
}

export function buildServiceWhatsAppUrl(
  payload: ServiceWhatsAppPayload
): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(
    formatServiceBookingMessage(payload)
  )}`;
}

export function buildServiceSmsUrl(payload: ServiceWhatsAppPayload): string {
  return `sms:+${BUSINESS.whatsappNumber}?&body=${encodeURIComponent(
    formatServiceBookingMessage(payload)
  )}`;
}

export function buildGeneralSmsUrl(customMessage?: string): string {
  const text =
    customMessage?.trim() ||
    `Hello ${BUSINESS.name}, I need automotive / DMV service in New Jersey, USA. Please call or text me back.`;
  return `sms:+${BUSINESS.whatsappNumber}?&body=${encodeURIComponent(text)}`;
}

export function formatContactWhatsAppMessage(
  payload: ContactWhatsAppPayload
): string {
  const lines: string[] = [
    `Hello ${BUSINESS.name}! I have an inquiry from your website:`,
    "",
    `Name: ${payload.name.trim()}`,
    `Phone: ${payload.phone.trim()}`,
    `Location: ${
      payload.customerLocation?.trim()
        ? `${payload.customerLocation.trim()}, New Jersey, USA`
        : "New Jersey, USA"
    }`,
  ];

  if (payload.email?.trim()) {
    lines.push(`Email: ${payload.email.trim()}`);
  }

  if (payload.category?.trim()) {
    lines.push(`Service Category: ${payload.category.trim()}`);
  }

  lines.push("", `Message: ${payload.message.trim()}`);
  return lines.join("\n");
}

export function buildContactWhatsAppUrl(
  payload: ContactWhatsAppPayload
): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(
    formatContactWhatsAppMessage(payload)
  )}`;
}
