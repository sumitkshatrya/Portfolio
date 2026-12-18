import assert from "node:assert/strict";
import test from "node:test";

process.env.NODE_ENV = "test";

const { aiService } = await import("../services/aiService.js");
const { portfolioKnowledge } = await import("../data/portfolioKnowledge.js");
const { default: app } = await import("../server.js");

test("portfolioKnowledge includes Hirvanta AI, TRINEX, and updated stats", () => {
  const ids = portfolioKnowledge.projects.map((p) => p.id);
  assert.ok(ids.includes("hirvanta-ai"));
  assert.ok(ids.includes("trinex"));
  assert.ok(ids.includes("medicore-ai"));

  const hirvanta = portfolioKnowledge.projects.find((p) => p.id === "hirvanta-ai");
  assert.equal(hirvanta.liveUrl, "https://autoapply-ai-p5e3.onrender.com/");
  assert.equal(hirvanta.githubUrl, "https://github.com/sumitkshatrya/Hirvanta-AI");

  const trinex = portfolioKnowledge.projects.find((p) => p.id === "trinex");
  assert.equal(trinex.liveUrl, "https://trinex-voiceagent.netlify.app/");
  assert.equal(trinex.githubUrl, "https://github.com/sumitkshatrya/TRINEX");
});

test("aiService grounded fallback returns accurate projects, skills, resume, and education dates", () => {
  const projectsReply = aiService.getGroundedFallback("tell me about your projects");
  assert.match(projectsReply, /Hirvanta AI/);
  assert.match(projectsReply, /TRINEX/);
  assert.match(projectsReply, /https:\/\/autoapply-ai-p5e3\.onrender\.com\//);
  assert.match(projectsReply, /https:\/\/trinex-voiceagent\.netlify\.app\//);

  const skillsReply = aiService.getGroundedFallback("what is your tech stack?");
  assert.match(skillsReply, /TypeScript/);
  assert.match(skillsReply, /BullMQ/);
  assert.match(skillsReply, /Playwright/);

  const eduReply = aiService.getGroundedFallback("tell me about your education");
  assert.match(eduReply, /Aug 2023 – Jun 2025/);
  assert.match(eduReply, /Aug 2019 – Jun 2023/);

  const resumeReply = aiService.getGroundedFallback("where is your resume?");
  assert.match(resumeReply, /\/resume\.pdf/);
});

test("Express server health, CORS allowlist, and /api/chat validation", async (t) => {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  t.after(() => server.close());

  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);
  const healthJson = await healthRes.json();
  assert.equal(healthJson.status, "healthy");

  const emptyChatRes = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "   " }),
  });
  assert.equal(emptyChatRes.status, 400);

  const longChatRes = await fetch(`${baseUrl}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "a".repeat(601) }),
  });
  assert.equal(longChatRes.status, 400);

  const disallowedCorsRes = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: "https://evil-example.com" },
  });
  assert.equal(disallowedCorsRes.status, 403);

  const notFoundRes = await fetch(`${baseUrl}/api/nonexistent`);
  assert.equal(notFoundRes.status, 404);
});
