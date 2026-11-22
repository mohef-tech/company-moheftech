"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import Link from "next/link";
import type { PriceType } from "@prisma/client";
import { getCheapestPriceLabel } from "@/lib/pricing";
import { buildWhatsappLink } from "@/lib/whatsapp";

type ServiceCard = {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string | null;
  priceOptions: { price: number | null; priceType: PriceType }[];
};

type PillarGroup = {
  pillar: string;
  services: ServiceCard[];
};

type SettingsForServices = {
  primaryWhatsapp: string;
};

function toAnchorId(pillar: string) {
  return `pilar-${pillar.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
}

function CategoryIcon({ category }: { category: string }) {
  const lower = category.toLowerCase();

  if (lower.includes("hardware") || lower.includes("komputer") || lower.includes("laptop")) {
    return (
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
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    );
  }

  if (lower.includes("web") || lower.includes("sistem") || lower.includes("aplikasi")) {
    return (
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
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    );
  }

  if (lower.includes("jaringan") || lower.includes("network") || lower.includes("cloud")) {
    return (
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
        <path d="M5 12.55a11 11 0 0 1 14.08 0" />
        <path d="M1.42 9a16 16 0 0 1 21.16 0" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
      </svg>
    );
  }

  return (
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
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function ServiceCardComponent({
  service,
  featured,
  index,
}: {
  service: ServiceCard;
  featured: boolean;
  index: number;
}) {
  return (
    <article
      className={`service-card reveal-item${featured ? " service-card-featured" : ""}`}
      style={{ transitionDelay: `${Math.min(index, 4) * 45}ms` }}
    >
      <div className="service-card-top">
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="service-card-category">{service.category}</span>
          {featured && <span className="service-featured-tag">Layanan Utama</span>}
        </div>
        <span className="service-card-icon">
          <CategoryIcon category={service.category} />
        </span>
      </div>

      <h4 className="service-card-title">{service.name}</h4>
      <p className="service-card-desc">{service.shortDescription}</p>

      <div className="service-card-footer">
        <p className="service-price">{getCheapestPriceLabel(service.priceOptions)}</p>

        {service.description && (
          <Link
            href={`?layanan=${service.slug}`}
            scroll={false}
            className="service-detail-link"
          >
            Detail
            <svg
              aria-hidden="true"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        )}
      </div>
    </article>
  );
}

export function ServicesSection({
  groups,
  settings,
}: {
  groups: PillarGroup[];
  settings: SettingsForServices;
}) {
  const [query, setQuery] = useState("");
  const [activePillar, setActivePillar] = useState("all");
  const sectionRef = useRef<HTMLElement>(null);

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();

    return groups
      .filter((group) => activePillar === "all" || group.pillar === activePillar)
      .map((group) => ({
        pillar: group.pillar,
        services: q
          ? group.services.filter((service) =>
              [service.name, service.category, service.shortDescription]
                .join(" ")
                .toLowerCase()
                .includes(q),
            )
          : group.services,
      }))
      .filter((group) => group.services.length > 0);
  }, [groups, query, activePillar]);

  const hasAnyResult = filteredGroups.length > 0;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll(".reveal-item");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (query.trim() || activePillar !== "all" || reduced) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredGroups, query, activePillar]);

  return (
    <section id="layanan" ref={sectionRef} className="section-block">
      <div className="page-container">
        <div className="catalog-header">
          <div>
            <p className="section-kicker">Layanan Kami</p>
            <h2 className="section-title">Katalog Layanan &amp; Estimasi Harga</h2>
            <p className="section-desc">
              Pilihan layanan IT untuk kebutuhan digital bisnis Anda, mulai dari
              perbaikan perangkat hingga pembuatan website dan konsultasi teknologi.
            </p>
          </div>
        </div>

        <div className="catalog-controls">
          <div>
            <label htmlFor="layanan-search" className="sr-only">
              Cari layanan
            </label>
            <div className="search-wrapper">
              <input
                id="layanan-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Cari layanan yang Anda butuhkan..."
                className="search-input"
              />
              <svg
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                style={{
                  position: "absolute",
                  right: 14,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 18,
                  height: 18,
                  color: "var(--color-muted)",
                  pointerEvents: "none",
                }}
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
          </div>

          {groups.length > 1 && (
            <div className="pillar-tabs" role="tablist" aria-label="Filter kategori layanan">
              <button
                type="button"
                role="tab"
                aria-selected={activePillar === "all"}
                className={`pillar-tab${activePillar === "all" ? " active" : ""}`}
                onClick={() => setActivePillar("all")}
              >
                Semua Layanan
              </button>
              {groups.map((group) => (
                <button
                  key={group.pillar}
                  type="button"
                  role="tab"
                  aria-selected={activePillar === group.pillar}
                  className={`pillar-tab${activePillar === group.pillar ? " active" : ""}`}
                  onClick={() => setActivePillar(group.pillar)}
                >
                  {group.pillar}
                </button>
              ))}
            </div>
          )}
        </div>

        {!hasAnyResult && (
          <div className="surface-card" style={{ maxWidth: 480 }}>
            <p
              style={{
                fontWeight: 600,
                color: "var(--color-foreground)",
                marginBottom: 8,
              }}
            >
              Layanan tidak ditemukan
            </p>
            <p
              style={{
                fontSize: 14,
                color: "var(--color-secondary)",
                marginBottom: 20,
              }}
            >
              Konsultasikan kebutuhan spesifik Anda langsung dengan tim kami melalui
              WhatsApp.
            </p>
            <a
              href={buildWhatsappLink(
                settings.primaryWhatsapp,
                "Halo, saya mencari layanan yang tidak ada di daftar. Bisa dibantu?",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              style={{ fontSize: 14 }}
            >
              Konsultasi via WhatsApp
            </a>
          </div>
        )}

        <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
          {filteredGroups.map((group, groupIndex) => (
            <div key={group.pillar} id={toAnchorId(group.pillar)}>
              <div className="pillar-header">
                <div className="pillar-heading-row">
                  <span className="pillar-number">
                    {String(groupIndex + 1).padStart(2, "0")}
                  </span>
                  <h3 className="pillar-heading">{group.pillar}</h3>
                </div>
                <span className="pillar-count">{group.services.length} layanan</span>
              </div>
              <div className="services-grid">
                {group.services.map((service, idx) => (
                  <ServiceCardComponent
                    key={service.id}
                    service={service}
                    featured={idx === 0 && group.services.length >= 3}
                    index={idx}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
