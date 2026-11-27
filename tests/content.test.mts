// Content-integrity checks for app/data.ts. Run with `npm test` (Node type stripping, no extra dependencies).
import { test } from "node:test";
import assert from "node:assert/strict";
import { jobs, navLinks, projects, services } from "../app/data.ts";

test("project slugs are unique and URL-safe", () => {
  const slugs = projects.map(p => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

test("CoachMind presents its vision as planned, not built", () => {
  const coach = projects.find(p => p.slug === "coachmind");
  assert.ok(coach?.planned?.length, "planned capabilities listed");
  assert.equal(coach.implementation, undefined, "no implementation claims without evidence");
  assert.match(coach.status.text, /not completed/i);
});

test("Ecommerce Platform is described as a modular monolith, never microservices", () => {
  const p = projects.find(x => x.slug === "ecommerce-platform");
  assert.ok(p);
  assert.doesNotMatch(JSON.stringify(p).replace(/not microservices/gi, ""), /microservice/i);
});

test("professional case studies carry the confidentiality note", () => {
  for (const p of projects.filter(x => x.group === "professional")) assert.match(p.status.text, /permission/);
});

test("navigation includes the required sections and services have a CTA target", () => {
  assert.deepEqual(navLinks.map(([, label]) => label), ["Home", "Work", "Expertise", "Career", "About", "Services", "Contact"]);
  for (const s of services) assert.ok(s.id && s.receive.length > 0);
  assert.ok(jobs.every(j => j.dates && j.role && j.company));
});

test("real project visuals point at real evidence", async () => {
  const { existsSync } = await import("node:fs");
  for (const p of projects) {
    if (p.architecture) for (const m of p.architecture.checkout) assert.ok(p.architecture.modules.includes(m), `${m} is a module`);
    if (p.screenshot) assert.ok(existsSync(`public${p.screenshot.src}`), `${p.screenshot.src} exists`);
    assert.ok(!(p.planned && p.screenshot), "planned products never show a screenshot");
  }
});
