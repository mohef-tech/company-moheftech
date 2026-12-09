import { getPublicSettings } from "@/lib/settings";
import { getVisiblePortfolio } from "@/lib/portfolio";
import { SiteHeader } from "@/components/public/site-header";
import { SiteFooter } from "@/components/public/site-footer";
import { PortfolioBento } from "@/components/public/portfolio-bento";
import {
  SolutionIndex,
  type SolutionGroup,
} from "@/components/public/solution-index";
import { buildWhatsappLink } from "@/lib/whatsapp";

const SOLUTION_GROUPS: readonly SolutionGroup[] = [
  {
    id: "berlangganan",
    title: "Pengelolaan IT Berlangganan",
    summary: "Perawatan berkala sistem, jaringan, dan perangkat kerja",
    problem:
      "Tim kerja terhambat kendala teknis harian, pencadangan data belum rutin, atau belum ada penanggung jawab IT tetap.",
    deliverables: [
      "Pemantauan rutin sistem aplikasi, server, dan perangkat kantor",
      "Penanganan kendala teknis pengguna secara terjadwal maupun saat darurat",
      "Pencadangan data berkala dan pemeriksaan kondisi perangkat",
      "Evaluasi rutin untuk mencegah gangguan sebelum mengganggu pekerjaan",
    ],
    ctaLabel: "Jadwalkan Audit IT untuk kelompok ini",
  },
  {
    id: "software-ai",
    title: "Software, Database & AI",
    summary: "Aplikasi internal, perapian data, dan otomatisasi kerja",
    problem:
      "Pencatatan masih tersebar di banyak file terpisah, antar-bagian sulit sinkron, atau pekerjaan berulang menyita waktu staf.",
    deliverables: [
      "Pembuatan aplikasi web dan sistem internal sesuai alur kerja bisnis",
      "Penataan struktur database dan integrasi antar-sistem yang sudah dipakai",
      "Dashboard laporan untuk pengecekan stok, kas, atau jadwal kerja",
      "Otomatisasi tugas berulang dan penerapan AI pada proses yang relevan",
    ],
    ctaLabel: "Diskusikan kebutuhan software & data",
  },
  {
    id: "infrastruktur",
    title: "Infrastruktur & Perangkat",
    summary: "Jaringan kantor, server, cloud, dan kesiapan hardware",
    problem:
      "Koneksi kantor sering putus, akses data antar-staf belum tertata, atau perangkat kerja mulai melambat dan menghambat aktivitas.",
    deliverables: [
      "Penataan jaringan lokal kantor, Wi-Fi kerja, dan pembagian akses",
      "Penyiapan serta migrasi server lokal maupun layanan cloud",
      "Pemeriksaan dasar keamanan akses dan pengaturan hak pengguna",
      "Rekomendasi spesifikasi, upgrade komponen, dan perbaikan perangkat",
    ],
    ctaLabel: "Konsultasikan infrastruktur & perangkat",
  },
];

const WORKFLOW_STEPS = [
  {
    label: "Langkah 1",
    title: "Audit Awal",
    description:
      "Memetakan kondisi sistem, data, jaringan, dan hambatan teknis yang sedang dihadapi tim Anda.",
  },
  {
    label: "Langkah 2",
    title: "Kesepakatan Lingkup",
    description:
      "Menyusun prioritas pekerjaan, tahapan jadwal, dan rincian biaya tertulis sebelum pengerjaan dimulai.",
  },
  {
    label: "Langkah 3",
    title: "Pengerjaan & Serah Terima",
    description:
      "Eksekusi bertahap disertai pembaruan berkala, dokumentasi penggunaan, dan perawatan sesuai kesepakatan.",
  },
] as const;

export default async function HomePage() {
  const [settings, portfolioItems] = await Promise.all([
    getPublicSettings(),
    getVisiblePortfolio(),
  ]);

  const auditMessage =
    "Halo Mohef Tech, saya ingin menjadwalkan Audit IT untuk kebutuhan sistem kami.";

  return (
    <>
      <SiteHeader businessName={settings.businessName} />

      <main id="main-content" tabIndex={-1}>
        <section id="home" className="hero-section">
          <div className="page-container">
            <div className="hero-intro">
              <h1 className="hero-title">
                <span className="hero-title-serif">{settings.businessName}</span>,{" "}
                Mitra Teknis Software &amp; Sistem Kerja{" "}
                <span className="hero-title-muted">untuk Bisnis.</span>
              </h1>
              <p className="hero-subtitle">
                Membantu tim Anda merapikan sistem internal, membangun aplikasi
                khusus, serta menjaga kesiapan jaringan dan perangkat dalam satu
                koordinasi.
              </p>

              <div className="hero-actions">
                <a href="#kontak" className="btn-hero-primary">
                  Minta Audit IT
                </a>
                <a href="#layanan" className="hero-text-link">
                  Pilih kelompok solusi
                  <svg
                    aria-hidden="true"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14" />
                    <path d="m19 12-7 7-7-7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="layanan" className="section-block section-surface">
          <div className="page-container">
            <div className="section-head">
              <p className="section-kicker">Indeks Solusi</p>
              <h2 className="section-title">Pilih Kelompok Solusi</h2>
              <p className="section-desc">
                Pilih kategori di bawah untuk melihat masalah yang ditangani dan
                rincian lingkup pekerjaannya.
              </p>
            </div>

            <SolutionIndex groups={SOLUTION_GROUPS} />
          </div>
        </section>

        <section id="cara-kerja" className="section-block">
          <div className="page-container">
            <div className="section-head">
              <p className="section-kicker">Cara Kerja</p>
              <h2 className="section-title">Tahapan Mulai Kerja Sama</h2>
            </div>

            <ol className="workflow-list">
              {WORKFLOW_STEPS.map((step) => (
                <li key={step.title} className="workflow-item">
                  <p className="workflow-label">{step.label}</p>
                  <h3 className="workflow-title">{step.title}</h3>
                  <p className="workflow-desc">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="portfolio" className="section-block section-surface">
          <div className="page-container">
            <div className="section-head">
              <p className="section-kicker">Studi Kasus</p>
              <h2 className="section-title">Contoh Pekerjaan</h2>
              <p className="section-desc">
                Beberapa sistem yang telah dibangun sesuai kebutuhan masing-masing
                pengguna.
              </p>
            </div>

            {portfolioItems.length === 0 ? (
              <p className="empty-inline-note">
                Daftar studi kasus sedang diperbarui. Hubungi kami melalui bagian
                kontak di bawah untuk melihat contoh pekerjaan yang relevan.
              </p>
            ) : (
              <PortfolioBento items={portfolioItems} />
            )}
          </div>
        </section>

        <section id="tentang" className="section-block about-dark-section">
          <div className="page-container">
            <div className="about-narrow">
              <p className="hero-kicker">Tentang</p>
              <h2 className="about-title">{settings.businessName}</h2>
              <p className="about-desc">{settings.aboutDescription}</p>
              {settings.githubUrl && (
                <a
                  href={settings.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="about-github-link"
                >
                  Lihat repositori di GitHub
                  <svg
                    aria-hidden="true"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M7 7h10v10" />
                  </svg>
                </a>
              )}
            </div>
          </div>
        </section>

        <section id="kontak" className="section-block section-surface">
          <div className="page-container">
            <div className="section-head">
              <p className="section-kicker">Kontak</p>
              <h2 className="section-title">Jadwalkan Audit IT Awal</h2>
            </div>

            <div className="contact-layout">
              <div className="contact-column">
                <p className="contact-lead">
                  Kirim gambaran singkat kendala atau rencana sistem Anda melalui
                  WhatsApp untuk menentukan jadwal diskusi.
                </p>

                <div className="contact-primary-action">
                  <a
                    href={buildWhatsappLink(
                      settings.primaryWhatsapp,
                      auditMessage,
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
                    Minta Audit IT via WhatsApp
                  </a>
                </div>

                <dl className="contact-meta-list">
                  <div className="contact-meta-row">
                    <dt>WhatsApp Utama</dt>
                    <dd>
                      <a
                        href={buildWhatsappLink(
                          settings.primaryWhatsapp,
                          auditMessage,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-inline-link"
                      >
                        {settings.primaryWhatsapp}
                      </a>
                    </dd>
                  </div>
                  {settings.secondaryWhatsapp && (
                    <div className="contact-meta-row">
                      <dt>Alternatif</dt>
                      <dd>
                        <a
                          href={buildWhatsappLink(
                            settings.secondaryWhatsapp,
                            auditMessage,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-inline-link"
                        >
                          {settings.secondaryWhatsapp}
                        </a>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="contact-column contact-column-divider">
                <h3 className="contact-subheading">Lokasi &amp; Pertemuan</h3>
                <p className="contact-location-text">
                  {settings.locationMeetingText}
                </p>

                {settings.showGoogleMaps && settings.googleMapsUrl && (
                  <a
                    href={settings.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-maps-link"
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

      <SiteFooter businessName={settings.businessName} />
    </>
  );
}
