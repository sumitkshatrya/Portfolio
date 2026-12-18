import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { engineeringPillars } from "../src/data/engineeringData.js";
import {
  certificationsData,
  educationData,
  workExperiences,
} from "../src/data/experienceData.js";
import { profileData } from "../src/data/profileData.js";
import { projectsData } from "../src/data/projectsData.js";
import { skillsData } from "../src/data/skillsData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "../public");

test("all projects have required metadata and valid URLs", () => {
  assert.ok(projectsData.length >= 9);
  const featured = projectsData.filter((p) => p.featured);
  assert.equal(featured.length, 3);

  for (const project of projectsData) {
    assert.ok(project.id && project.title && project.tagline);
    assert.ok(Array.isArray(project.technologies) && project.technologies.length > 0);
    assert.ok(Array.isArray(project.contributions) && project.contributions.length > 0);
    if (project.liveUrl) {
      assert.match(project.liveUrl, /^https:\/\//);
    }
    if (project.githubUrl) {
      assert.match(project.githubUrl, /^https:\/\/github\.com\//);
    }
  }
});

test("skillsData covers key resume technologies", () => {
  const allSkillNames = skillsData.flatMap((group) => group.items.map((i) => i.name));
  for (const expected of [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Mongoose",
    "Redis",
    "BullMQ",
    "Playwright",
    "Docker",
    "Electron",
    "Zod",
    "PDFKit",
    "Claude Code",
    "Antigravity",
  ]) {
    assert.ok(allSkillNames.includes(expected), `Missing skill: ${expected}`);
  }
});

test("all public assets referenced by portfolio exist in client/public", () => {
  const assetPaths = [
    profileData.socials.resume,
    "/og-banner.png",
    ...workExperiences.map((e) => e.certificate).filter(Boolean),
    ...certificationsData.map((c) => c.file).filter(Boolean),
  ];

  for (const assetUrl of assetPaths) {
    const filePath = path.join(publicDir, assetUrl.replace(/^\//, ""));
    assert.ok(fs.existsSync(filePath), `Missing public asset: ${filePath}`);
  }

  assert.ok(educationData.length === 2);
  assert.ok(engineeringPillars.length === 4);
});
