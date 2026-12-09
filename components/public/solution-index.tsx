"use client";

import { useEffect, useRef, useState } from "react";

export type SolutionGroup = {
  id: string;
  title: string;
  summary: string;
  problem: string;
  deliverables: readonly string[];
  ctaLabel: string;
};

export function SolutionIndex({
  groups,
}: {
  groups: readonly SolutionGroup[];
}) {
  const [activeId, setActiveId] = useState(groups[0]?.id ?? "");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    groups.forEach((group, index) => {
      const panel = panelRefs.current[index];
      if (!panel) return;

      const isActive = group.id === activeId;
      if (isActive) {
        panel.removeAttribute("hidden");
      } else {
        panel.setAttribute("hidden", "until-found");
      }

      const handleBeforeMatch = () => {
        setActiveId(group.id);
      };

      panel.addEventListener("beforematch", handleBeforeMatch);
      cleanups.push(() =>
        panel.removeEventListener("beforematch", handleBeforeMatch),
      );
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [activeId, groups]);

  function selectByIndex(index: number, shouldFocus = false) {
    const target = groups[index];
    if (!target) return;
    setActiveId(target.id);

    const button = tabRefs.current[index];
    if (button) {
      if (shouldFocus) button.focus();
      button.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const lastIndex = groups.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectByIndex(nextIndex, true);
    }
  }

  return (
    <div className="solution-directory">
      <div
        className="solution-tablist"
        role="tablist"
        aria-label="Kelompok solusi Mohef Tech"
      >
        {groups.map((group, index) => {
          const isSelected = group.id === activeId;
          return (
            <button
              key={group.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={`solusi-tab-${group.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              className="solution-tab"
              onClick={() => selectByIndex(index, false)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span className="solution-tab-title">{group.title}</span>
              <span className="solution-tab-summary">{group.summary}</span>
            </button>
          );
        })}
      </div>

      <div className="solution-panels-stack">
        {groups.map((group, index) => {
          const isSelected = group.id === activeId;
          return (
            <div
              key={group.id}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              role="tabpanel"
              aria-labelledby={`solusi-tab-${group.id}`}
              hidden={!isSelected}
              className="solution-panel"
            >
              <div className="solution-panel-body">
                <h3 className="solution-panel-title">{group.title}</h3>

                <div className="solution-panel-block">
                  <p className="solution-panel-label">Masalah yang ditangani</p>
                  <p className="solution-panel-problem">{group.problem}</p>
                </div>

                <div className="solution-panel-block">
                  <p className="solution-panel-label">Cakupan pekerjaan</p>
                  <ul className="solution-deliverables">
                    {group.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="solution-panel-actions">
                  <a href="#kontak" className="solution-panel-link">
                    {group.ctaLabel}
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
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
