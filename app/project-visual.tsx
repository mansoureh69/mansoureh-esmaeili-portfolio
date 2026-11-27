import type { Project } from "./data";

/* Placeholder composition until real screenshots exist. Labelled as such; never presented as a product screenshot. */
export function ProjectVisual({ project, index }: { project: Project; index: number }) {
  return <div className={`pv pv-${project.tone}`} aria-hidden="true">
    <span className="pv-shape pv-shape-1" />
    <span className="pv-shape pv-shape-2" data-parallax />
    <span className="pv-num">{String(index + 1).padStart(2, "0")}</span>
    <div className="pv-stack">{project.diagram.map(label => <span key={label}>{label}</span>)}</div>
    <span className="pv-caption">Illustration · not a product screenshot</span>
  </div>;
}
