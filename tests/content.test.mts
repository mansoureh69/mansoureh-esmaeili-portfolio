// Content-integrity checks for app/data.ts. Run with `npm test` (Node type stripping, no extra dependencies).
import { test } from "node:test";
import assert from "node:assert/strict";
import { expertise, jobs, navLinks, pathways, projects, services } from "../app/data.ts";

test("project slugs are unique and URL-safe", () => {
  const slugs = projects.map(p => p.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  for (const slug of slugs) assert.match(slug, /^[a-z0-9-]+$/);
});

test("CoachMind is positioned as a personal brand & digital growth productized service, not white-label SaaS", () => {
  const coach = projects.find(p => p.slug === "coachmind");
  assert.ok(coach, "CoachMind project exists");
  assert.equal(coach.classification, "Productized service");
  assert.ok(coach.scopeItems?.length, "CoachMind lists its productized service scope");
  assert.equal(coach.implementation, undefined, "no fabricated implementation claims");
  assert.doesNotMatch(coach.summary + coach.overview, /white-label SaaS/i);
});

test("Ecommerce Platform is described as a modular monolith, never microservices", () => {
  const p = projects.find(x => x.slug === "ecommerce-platform");
  assert.ok(p);
  assert.doesNotMatch(JSON.stringify(p).replace(/not microservices|over microservices/gi, ""), /microservice/i);
  assert.ok(p.notYetImplemented?.length, "lists incomplete scope explicitly");
});

test("career timeline matches exact CV dates", () => {
  const expected = new Map([
    ["GenX", "September 2026 – Present"],
    ["Bent Oak Systems", "August 2024 – August 2026"],
    ["Total e Integrated", "April 2022 – August 2024"],
    ["FuSoft", "March 2019 – April 2022"],
    ["Baridsoft", "November 2018 – March 2019"],
  ]);
  for (const [company, dates] of expected) {
    const job = jobs.find(j => j.company === company);
    assert.ok(job, `${company} exists in jobs`);
    assert.equal(job.dates, dates, `${company} dates match CV`);
  }
  const genx = jobs.find(j => j.company === "GenX");
  assert.equal(genx?.role, "Part-time Frontend Developer");
  assert.equal(genx?.employmentType, "Part-time");
  assert.equal(genx?.status, "Present");
});

test("professional case studies carry the confidentiality note", () => {
  for (const p of projects.filter(x => x.group === "professional")) {
    assert.match(p.status.text, /confidentiality/i);
  }
});

test("navigation, pathways, expertise, and services are complete", () => {
  assert.deepEqual(navLinks.map(([, label]) => label), ["Home", "Work", "Expertise", "Career", "About", "Services", "Contact"]);
  assert.equal(services.length, 4);
  for (const s of services) assert.ok(s.id && s.receive.length > 0 && s.ctaLabel);
  assert.equal(pathways.length, 2);
  assert.equal(expertise.length, 5);
  for (const e of expertise) assert.ok(e.production.length > 0 && e.exploring.length > 0);
});

test("real project visuals point at real evidence", async () => {
  const { existsSync } = await import("node:fs");
  for (const p of projects) {
    if (p.architecture) {
      for (const m of p.architecture.checkout) assert.ok(p.architecture.modules.includes(m), `${m} is a module`);
    }
    if (p.screenshot) assert.ok(existsSync(`public${p.screenshot.src}`), `${p.screenshot.src} exists`);
    if (p.gallery) {
      for (const item of p.gallery) assert.ok(existsSync(`public${item.src}`), `${item.src} exists`);
    }
  }
});
