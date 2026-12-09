import { prisma } from "@/lib/db/prisma";

const SETTINGS_ID = "singleton";

export type PublicSettings = {
  businessName: string;
  tagline: string;
  aboutDescription: string;
  primaryWhatsapp: string;
  secondaryWhatsapp: string | null;
  whatsappMessageTemplate: string;
  githubUrl: string;
  googleMapsUrl: string | null;
  showGoogleMaps: boolean;
  locationMeetingText: string;
};

export const DEFAULT_SETTINGS: PublicSettings = {
  businessName: "Mohef Tech",
  tagline:
    "Pengelolaan IT satu pintu dan pengembangan sistem digital untuk perusahaan",
  aboutDescription:
    "Mohef Tech menangani pengelolaan IT perusahaan dalam satu koordinasi, dengan fokus pada pengembangan software, penataan database, otomatisasi kerja, serta kesiapan infrastruktur dan perangkat.",
  primaryWhatsapp: "082336744354",
  secondaryWhatsapp: "085785168163",
  whatsappMessageTemplate:
    "Halo Mohef Tech, saya ingin konsultasi mengenai [layanan].\n\n[Tulis kebutuhan atau rencana perusahaan Anda]",
  githubUrl: "https://github.com/mohef-tech",
  googleMapsUrl: null,
  showGoogleMaps: false,
  locationMeetingText:
    "Jadwal diskusi dan lokasi pertemuan disesuaikan dengan kebutuhan tim Anda, baik secara daring maupun tatap muka sesuai kesepakatan melalui WhatsApp.",
};

// Public pages stay read-only and fall back to static defaults when DB is empty or unavailable.
export async function getPublicSettings(): Promise<PublicSettings> {
  try {
    const settings = await prisma.settings.findUnique({
      where: { id: SETTINGS_ID },
    });
    return settings ?? DEFAULT_SETTINGS;
  } catch (error) {
    console.error(
      "[settings] Gagal membaca settings dari database, memakai fallback statis:",
      error,
    );
    return DEFAULT_SETTINGS;
  }
}

export async function getOrCreateSettings() {
  return prisma.settings.upsert({
    where: { id: SETTINGS_ID },
    update: {},
    create: { id: SETTINGS_ID, ...DEFAULT_SETTINGS },
  });
}

export async function writeSettings(data: PublicSettings) {
  return prisma.settings.upsert({
    where: { id: SETTINGS_ID },
    update: data,
    create: { id: SETTINGS_ID, ...data },
  });
}