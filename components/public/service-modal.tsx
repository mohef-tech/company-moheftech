"use client";

import { useEffect } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { formatRupiah } from "@/lib/pricing";
import { buildWhatsappLink, buildServiceWhatsappMessage } from "@/lib/whatsapp";

type PriceOption = {
  id: string;
  label: string;
  price: number | null;
  priceType: string;
};

type ServiceDetail = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  priceOptions: PriceOption[];
};

type SettingsForModal = {
  primaryWhatsapp: string;
  whatsappMessageTemplate: string;
};

export function ServiceModal({
  services,
  settings,
}: {
  services: ServiceDetail[];
  settings: SettingsForModal;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const slug = searchParams.get("layanan");

  const service = services.find((s) => s.slug === slug) ?? null;

  function close() {
    router.push(pathname, { scroll: false });
  }

  useEffect(() => {
    if (!service) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [service]);

  if (!service) return null;

  return (
    <div
      className="modal-overlay"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 16,
            paddingBottom: 16,
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <div>
            <p className="section-kicker" style={{ marginBottom: 4 }}>
              Detail Layanan
            </p>
            <h3
              id="service-modal-title"
              style={{
                fontSize: 20,
                fontWeight: 600,
                color: "var(--color-foreground)",
                lineHeight: 1.3,
              }}
            >
              {service.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={close}
            aria-label="Tutup detail layanan"
            className="modal-close-btn"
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {service.description && (
          <p
            style={{
              marginBottom: 20,
              whiteSpace: "pre-line",
              color: "var(--color-secondary)",
              fontSize: 14,
              lineHeight: 1.65,
            }}
          >
            {service.description}
          </p>
        )}

        <div className="modal-price-box">
          <p
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--color-muted)",
              marginBottom: 8,
            }}
          >
            Opsi Harga
          </p>

          {service.priceOptions.map((option) => (
            <div key={option.id} className="modal-price-row">
              <span style={{ fontSize: 14, color: "var(--color-secondary)" }}>
                {option.label}
              </span>
              <span className="modal-price-value">
                {option.price !== null ? formatRupiah(option.price) : "Konsultasi"}
              </span>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: 12,
            color: "var(--color-muted)",
            marginBottom: 20,
          }}
        >
          Harga dapat menyesuaikan kondisi dan kebutuhan spesifik.
        </p>

        <a
          href={buildWhatsappLink(
            settings.primaryWhatsapp,
            buildServiceWhatsappMessage(settings.whatsappMessageTemplate, service.name),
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
      </div>
    </div>
  );
}
