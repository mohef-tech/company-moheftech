import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicSettings } from "@/lib/settings";
import { getActiveServicesGroupedByPillar } from "@/lib/services";
import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { ServicesSection } from "@/components/public/services-section";
import { ServiceModal } from "@/components/public/service-modal";

export const metadata: Metadata = {
  title: "Katalog Tarif Layanan IT | Mohef Tech",
  description:
    "Daftar layanan dan estimasi tarif ritel Mohef Tech untuk kebutuhan website, software, dan perangkat.",
};

export default async function KatalogPage() {
  const [settings, serviceGroups] = await Promise.all([
    getPublicSettings(),
    getActiveServicesGroupedByPillar(),
  ]);
  const allServices = serviceGroups.flatMap((group) => group.services);

  return (
    <>
      <SiteHeader businessName={settings.businessName} />

      <main id="main-content" tabIndex={-1}>
        <section className="subpage-hero">
          <div className="page-container subpage-hero-inner">
            <div>
              <p className="hero-kicker">Halaman Pendukung</p>
              <h1 className="subpage-title">Katalog Layanan &amp; Estimasi Tarif</h1>
              <p className="subpage-desc">
                Daftar layanan satuan dan estimasi tarif awal. Untuk pengelolaan IT
                perusahaan secara menyeluruh, jadwalkan Audit IT bersama tim kami.
              </p>
            </div>

            <div className="subpage-actions">
              <Link href="/#kontak" className="nav-link-cta">
                Minta Audit IT
              </Link>
              <Link href="/" className="btn-hero-secondary">
                Kembali ke Profil Bisnis
              </Link>
            </div>
          </div>
        </section>

        <ServicesSection groups={serviceGroups} settings={settings} />
      </main>

      <SiteFooter businessName={settings.businessName} />

      <Suspense fallback={null}>
        <ServiceModal services={allServices} settings={settings} />
      </Suspense>
    </>
  );
}
