import { Suspense } from "react";
import Image from "next/image";
import { getOrCreateSettings } from "@/lib/settings";
import { getActiveServicesGroupedByPillar } from "@/lib/services";
import { getVisiblePortfolio } from "@/lib/portfolio";
import { ServicesSection } from "@/components/public/services-section";
import { ServiceModal } from "@/components/public/service-modal";
import { HeroPreview } from "@/components/public/hero-preview";
import { AboutIllustration } from "@/components/public/about-illustration";
import { PortfolioBento } from "@/components/public/portfolio-bento";
import { buildWhatsappLink } from "@/lib/whatsapp";

export default async function HomePage() {
  const settings = await getOrCreateSettings();
  const serviceGroups = await getActiveServicesGroupedByPillar();
  const allServices = serviceGroups.flatMap((group) => group.services);
  const portfolioItems = await getVisiblePortfolio();

  return (
    <>
      <header className="navbar">
        <div className="page-container navbar-inner">
          <a href="#home" className="nav-logo">
            <Image
              src="/logo/mohef-logo.png"
              alt={settings.businessName}
              width={32}
              height={32}
              priority
              className="nav-logo-img"
            />
            <span className="nav-logo-text">{settings.businessName}</span>
          </a>

          <nav aria-label="Navigasi utama">
            <ul className="nav-links">
              <li>
                <a href="#layanan" className="nav-link">
                  Layanan
                </a>
              </li>
              <li>
                <a href="#tentang" className="nav-link">
                  Tentang
                </a>
              </li>
              <li>
                <a href="#portfolio" className="nav-link">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#kontak" className="nav-link-cta">
                  Kontak
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section id="home" className="hero-section">
          <div className="page-container">
            <div className="hero-header-centered">
              <div className="hero-logo-badge">
                <Image
                  src="/logo/mohef-logo.png"
                  alt=""
                  width={44}
                  height={44}
                  priority
                  style={{ borderRadius: 10 }}
                />
              </div>

              <h1 className="hero-title">
                <span className="hero-title-serif">{settings.businessName},</span>{" "}
                Solusi IT &amp; Sistem Digital{" "}
                <span className="hero-title-muted">untuk Usaha Anda.</span>
              </h1>

              <p className="hero-subtitle">{settings.tagline}</p>

              <div className="hero-cta-centered">
                <a
                  href={buildWhatsappLink(
                    settings.primaryWhatsapp,
                    "Halo Mas Hendra, saya ingin konsultasi",
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  Konsultasi via WhatsApp
                </a>
                <a href="#layanan" className="hero-text-link">
                  Lihat semua layanan &amp; harga →
                </a>
              </div>
            </div>

            <HeroPreview groups={serviceGroups} />
          </div>
        </section>

        {/* Layanan */}
        <ServicesSection groups={serviceGroups} settings={settings} />

        {/* Tentang (Biru-Hitam selaras logo + Ilustrasi Alur Kerja) */}
        <section id="tentang" className="section-block about-dark-section">
          <div className="page-container">
            <div className="about-grid">
              <div>
                <p className="hero-kicker">Tentang Kami</p>
                <h2 className="about-title">Kenapa Memilih {settings.businessName}</h2>
                <p className="about-desc">{settings.aboutDescription}</p>

                <div className="about-points">
                  <div className="about-point-item">
                    <span className="about-point-num">01</span>
                    <div>
                      <h3>Solusi Tepat Sasaran</h3>
                      <p>Menyesuaikan sistem dan perbaikan dengan kebutuhan serta anggaran usaha Anda.</p>
                    </div>
                  </div>
                  <div className="about-point-item">
                    <span className="about-point-num">02</span>
                    <div>
                      <h3>Estimasi Biaya Terbuka</h3>
                      <p>Rincian biaya dan tahapan pengerjaan disepakati jelas sejak awal diskusi.</p>
                    </div>
                  </div>
                  <div className="about-point-item">
                    <span className="about-point-num">03</span>
                    <div>
                      <h3>Dukungan Setelah Rilis</h3>
                      <p>Pendampingan penggunaan dan pemeliharaan setelah pekerjaan selesai.</p>
                    </div>
                  </div>
                </div>
              </div>

              <AboutIllustration />
            </div>
          </div>
        </section>

        {/* Portfolio */}
        <section id="portfolio" className="section-block">
          <div className="page-container">
            <div style={{ marginBottom: 28 }}>
              <p className="section-kicker">Portfolio</p>
              <h2 className="section-title">Hasil Pekerjaan</h2>
              <p className="section-desc">
                Daftar proyek yang pernah kami kerjakan untuk klien dan pelaku usaha.
              </p>
            </div>

            {portfolioItems.length === 0 ? (
              <div className="surface-card" style={{ maxWidth: 480 }}>
                <p style={{ color: "var(--color-secondary)", fontSize: 14 }}>
                  Daftar portfolio sedang diperbarui. Hubungi kami melalui WhatsApp untuk
                  melihat contoh hasil pekerjaan yang relevan dengan usaha Anda.
                </p>
              </div>
            ) : (
              <PortfolioBento items={portfolioItems} />
            )}
          </div>
        </section>

        {/* Kontak */}
        <section id="kontak" className="section-block section-surface">
          <div className="page-container">
            <div style={{ marginBottom: 28 }}>
              <p className="section-kicker">Kontak</p>
              <h2 className="section-title">Mulai Konsultasi Proyek Anda</h2>
            </div>

            <div className="two-col-grid">
              <div className="contact-card">
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "var(--color-foreground)",
                    marginBottom: 8,
                  }}
                >
                  Hubungi via WhatsApp
                </h3>
                <p
                  style={{
                    color: "var(--color-secondary)",
                    fontSize: 14,
                    lineHeight: 1.65,
                    marginBottom: 20,
                  }}
                >
                  Ceritakan kebutuhan usaha Anda. Konsultasi awal gratis dan tanpa
                  kewajiban order.
                </p>

                <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                  <a
                    href={buildWhatsappLink(
                      settings.primaryWhatsapp,
                      "Halo Mas Hendra, saya ingin konsultasi",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-whatsapp"
                    style={{ width: "100%" }}
                  >
                    <svg
                      aria-hidden="true"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                    </svg>
                    Konsultasi via WhatsApp
                  </a>

                  {settings.secondaryWhatsapp && (
                    <a
                      href={buildWhatsappLink(
                        settings.secondaryWhatsapp,
                        "Halo, saya ingin konsultasi",
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                      style={{ width: "100%" }}
                    >
                      WhatsApp Alternatif
                    </a>
                  )}
                </div>

                <div
                  style={{
                    marginTop: 20,
                    padding: 16,
                    borderRadius: 8,
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <p
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      color: "var(--color-muted)",
                      marginBottom: 8,
                    }}
                  >
                    Nomor WhatsApp
                  </p>
                  <p
                    style={{
                      fontSize: 14,
                      color: "var(--color-foreground)",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {settings.primaryWhatsapp}
                  </p>
                  {settings.secondaryWhatsapp && (
                    <p
                      style={{
                        fontSize: 14,
                        color: "var(--color-secondary)",
                        marginTop: 4,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {settings.secondaryWhatsapp} (Alternatif)
                    </p>
                  )}
                </div>
              </div>

              <div className="contact-card">
                <h3
                  style={{
                    fontSize: 18,
                    fontWeight: 600,
                    color: "var(--color-foreground)",
                    marginBottom: 12,
                  }}
                >
                  Lokasi &amp; Jadwal Meeting
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "var(--color-secondary)",
                    lineHeight: 1.7,
                    whiteSpace: "pre-line",
                  }}
                >
                  {settings.locationMeetingText}
                </p>

                {settings.showGoogleMaps && settings.googleMapsUrl && (
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                    style={{ marginTop: 20, fontSize: 14 }}
                  >
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Buka di Google Maps
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="page-container">
          <p>
            © {new Date().getFullYear()} {settings.businessName}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </footer>

      <Suspense fallback={null}>
        <ServiceModal services={allServices} settings={settings} />
      </Suspense>
    </>
  );
}
