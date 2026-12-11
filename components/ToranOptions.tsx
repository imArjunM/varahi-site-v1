"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { TORANS, ToranArt, type ToranId } from "./torans";
import { TORAN_PREVIEW_KEY } from "./temple";
import { IMAGES, TORAN_STYLE } from "@/lib/data";

/** Side-by-side preview of every toran design, with a "try on the site" switch. */
export function ToranOptions() {
  const router = useRouter();
  const [previewing, setPreviewing] = useState<ToranId | null>(null);

  useEffect(() => {
    try {
      setPreviewing(localStorage.getItem(TORAN_PREVIEW_KEY) as ToranId | null);
    } catch {}
  }, []);

  const tryOnSite = (id: ToranId) => {
    try {
      localStorage.setItem(TORAN_PREVIEW_KEY, id);
    } catch {}
    // Full reload so the header toran picks up the choice.
    window.location.href = "/";
  };

  return (
    <div className="toran-options container-wide">
      <section className="info-hero toran-options-hero">
        <div>
          <p className="kicker ornate">Design options · Toran</p>
          <h1>
            Choose your
            <br />
            <em>toran.</em>
          </h1>
        </div>
        <div className="info-intro">
          <p>
            Seven doorway garlands, each drawn for Varahi Flowers. Use <strong>Try on the website</strong> to see one across every page (only in this browser). To make your choice permanent, set <code>TORAN_STYLE</code> in <code>lib/data.ts</code>.
          </p>
        </div>
      </section>

      <div className="toran-option-list">
        {TORANS.map((toran, index) => {
          const isDefault = toran.id === TORAN_STYLE;
          const isPreview = toran.id === previewing;
          return (
            <article className="toran-option" key={toran.id}>
              <div className="toran-option-head">
                <span className="toran-option-index">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h2>
                    {toran.name}
                    {isDefault && <span className="toran-badge">On the site now</span>}
                    {isPreview && !isDefault && <span className="toran-badge is-preview">Previewing</span>}
                  </h2>
                  <p>{toran.description}</p>
                  <code>{`TORAN_STYLE = "${toran.id}"`}</code>
                </div>
                <button className="button button-burgundy" onClick={() => tryOnSite(toran.id)}>
                  Try on the website <ArrowRight size={15} />
                </button>
              </div>
              <div className="toran-stage">
                <div className="toran-stage-header" aria-hidden="true">
                  <span />
                  <span className="toran-stage-logo">Varahi Flowers</span>
                  <span />
                </div>
                <div className="toran-stage-scene" style={{ backgroundImage: `url(${IMAGES.hero})` }}>
                  <div className="toran toran-static">
                    <ToranArt id={toran.id} />
                  </div>
                </div>
                <div className="toran-stage-scene is-light">
                  <div className="toran toran-static">
                    <ToranArt id={toran.id} />
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {previewing && (
        <p className="toran-options-reset">
          <Check size={14} /> You are previewing a toran in this browser.{" "}
          <button
            className="text-button"
            onClick={() => {
              try {
                localStorage.removeItem(TORAN_PREVIEW_KEY);
              } catch {}
              setPreviewing(null);
              router.refresh();
            }}
          >
            Return to the default
          </button>
        </p>
      )}
    </div>
  );
}
