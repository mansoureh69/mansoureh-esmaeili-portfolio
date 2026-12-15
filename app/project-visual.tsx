import Image from "next/image";
import type { Project, ScreenshotAsset } from "./data";

/*
  Real evidence first: an architecture diagram drawn from the repository, or an authentic screenshot.
  Projects without either render a clearly labelled editorial composition—never a fabricated UI screenshot.
*/
export function ProjectVisual({ project, index }: { project: Project; index: number }) {
  const tone = `pv pv-${project.tone}`;

  if (project.architecture) {
    const { modules, checkout } = project.architecture;
    const inTx = (m: string) => checkout.includes(m);
    const first = modules.findIndex(inTx);
    const before = modules.slice(0, first);
    const tx = modules.filter(inTx);
    const after = modules.filter((m, i) => i > first && !inTx(m));
    const label = `Architecture: one ASP.NET Core API containing ${modules.length} modules (${modules.join(", ")}), each with its own PostgreSQL schema. Checkout runs ${tx.join(", ")} in one serializable transaction.`;

    return (
      <figure className={`${tone} pv-arch`}>
        <div className="arch" role="img" aria-label={label}>
          <p className="arch-head">ASP.NET Core API · one deployment</p>
          <div className="arch-grid">
            {before.map(m => (
              <span key={m}>{m}</span>
            ))}
            <div className="arch-tx">
              <p>Checkout · one serializable transaction</p>
              {tx.map(m => (
                <span key={m}>{m}</span>
              ))}
            </div>
            {after.map(m => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <p className="arch-db">PostgreSQL · one schema per module · no cross-module foreign keys</p>
        </div>
        <figcaption className="pv-caption">Architecture diagram · from the public repository</figcaption>
      </figure>
    );
  }

  if (project.screenshot) {
    const s = project.screenshot;
    return (
      <figure className={`${tone} pv-shot`}>
        <div className="shot-frame">
          <div className="shot-bar" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <Image
            src={s.src}
            alt={s.alt}
            width={s.width}
            height={s.height}
            sizes="(max-width: 767px) 90vw, (max-width: 1023px) 80vw, 42vw"
          />
        </div>
        <figcaption className="pv-caption">{s.caption ?? "Screenshot · verified asset"}</figcaption>
      </figure>
    );
  }

  const caption =
    project.group === "professional"
      ? "Editorial overview · confidential commercial work"
      : project.classification === "Productized service"
        ? "Service framework · client visuals pending"
        : "Editorial composition · screenshots pending";

  return (
    <div className={tone} aria-hidden="true">
      <span className="pv-shape pv-shape-1" />
      <span className="pv-shape pv-shape-2" data-parallax />
      <span className="pv-num">{String(index + 1).padStart(2, "0")}</span>
      <div className="pv-stack">
        {project.diagram.map(label => (
          <span key={label}>{label}</span>
        ))}
      </div>
      <span className="pv-caption">{caption}</span>
    </div>
  );
}

export function ProjectGallery({ items }: { items: ScreenshotAsset[] }) {
  if (items.length === 0) return null;

  return (
    <div className="shot-gallery">
      {items.map(shot => (
        <figure className="shot-card" key={shot.src}>
          <div className="shot-frame">
            <div className="shot-bar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <Image
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes="(max-width: 767px) 92vw, 46vw"
            />
          </div>
          {shot.caption && <figcaption className="shot-caption">{shot.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
