"use client";

import { useState } from "react";
import Link from "next/link";
import type { PriceType } from "@prisma/client";
import { getCheapestPriceLabel } from "@/lib/pricing";

type PreviewService = {
  id: string;
  slug: string;
  name: string;
  category: string;
  shortDescription: string;
  description: string | null;
  priceOptions: { price: number | null; priceType: PriceType }[];
};

type PreviewGroup = {
  pillar: string;
  services: PreviewService[];
};

export function HeroPreview({ groups }: { groups: PreviewGroup[] }) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  if (groups.length === 0) return null;

  const activeGroup = groups[selectedIdx] ?? groups[0];
  const visibleServices = activeGroup.services.slice(0, 4);
  const totalServices = groups.reduce((acc, g) => acc + g.services.length, 0);

  return (
    <div className="hero-showcase-wrap" aria-label="Pratinjau interaktif katalog layanan">
      <div className="device-laptop">
        <div className="device-topbar">
          <div className="device-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="device-address">moheftech.id/katalog</span>
          <span className="device-total-badge">{totalServices} layanan aktif</span>
        </div>

        <div className="device-screen">
          <div className="device-tabs" role="tablist" aria-label="Pilih kategori pratinjau">
            {groups.map((group, idx) => (
              <button
                key={group.pillar}
                type="button"
                role="tab"
                aria-selected={idx === selectedIdx}
                className={`device-tab${idx === selectedIdx ? " active" : ""}`}
                onClick={() => setSelectedIdx(idx)}
              >
                {group.pillar}
              </button>
            ))}
          </div>

          <div className="device-grid">
            {visibleServices.map((service) => (
              <div key={service.id} className="device-row">
                <div className="device-row-info">
                  <span className="device-row-cat">{service.category}</span>
                  <span className="device-row-name">{service.name}</span>
                  <span className="device-row-desc">{service.shortDescription}</span>
                </div>
                <div className="device-row-footer">
                  <span className="device-row-price">
                    {getCheapestPriceLabel(service.priceOptions)}
                  </span>
                  {service.description && (
                    <Link
                      href={`?layanan=${service.slug}`}
                      scroll={false}
                      className="device-row-action"
                      aria-label={`Lihat detail ${service.name}`}
                    >
                      Detail
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {activeGroup.services.length > 4 && (
            <div className="device-footer-bar">
              <a href="#layanan" className="device-more-link">
                Lihat semua {activeGroup.services.length} layanan di {activeGroup.pillar} →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
