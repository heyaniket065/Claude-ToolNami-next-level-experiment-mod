import test from "node:test";
import assert from "node:assert/strict";

import { COMPLETE_TOOLS } from "./complete-tools";
import { GAMES_CATALOG } from "./games-data";
import {
  computeThemeRippleRadius,
  getPopularBentoTools,
  resolveSimpleToolBadge,
  TOTAL_GAMES_COUNT,
  TOTAL_TOOLS_COUNT,
  toWebpAsset,
} from "./site-metrics";
import { getTranslations, isValidLanguage } from "./i18n";

test("single source of truth counts match catalog arrays", () => {
  assert.equal(TOTAL_TOOLS_COUNT, COMPLETE_TOOLS.length);
  assert.equal(TOTAL_GAMES_COUNT, GAMES_CATALOG.length);
  assert.ok(TOTAL_TOOLS_COUNT > 90);
});

test("resolveSimpleToolBadge strictly returns Hot, New, Trending, or null", () => {
  assert.equal(resolveSimpleToolBadge("xphantor-studio"), "Hot");
  assert.equal(resolveSimpleToolBadge("jpg-to-pdf"), "New");
  assert.equal(resolveSimpleToolBadge("pdf-compressor"), "Trending");
  assert.equal(resolveSimpleToolBadge("unknown-tool-xyz", undefined, false), null);
});

test("getPopularBentoTools returns exactly 5 unique available tools", () => {
  const tools = getPopularBentoTools();
  assert.equal(tools.length, 5);
  assert.equal(new Set(tools.map((t) => t.slug)).size, 5);
  for (const t of tools) {
    assert.ok(!t.isUnavailable);
  }
});

test("i18n provides complete translations for en, mr, and hi", () => {
  assert.equal(isValidLanguage("en"), true);
  assert.equal(isValidLanguage("mr"), true);
  assert.equal(isValidLanguage("hi"), true);
  assert.equal(isValidLanguage("fr"), false);

  for (const code of ["en", "mr", "hi"] as const) {
    const t = getTranslations(code);
    assert.ok(t.hero.exploreCta.includes(String(TOTAL_TOOLS_COUNT)));
    assert.ok(t.hero.searchPlaceholder.includes(String(TOTAL_TOOLS_COUNT)));
    assert.ok(t.nav.home.length > 0);
    assert.ok(t.nav.tools.length > 0);
    assert.ok(t.nav.games.length > 0);
    assert.ok(t.nav.search.length > 0);
    assert.equal(typeof t.badges.Hot, "string");
    assert.equal(typeof t.badges.New, "string");
    assert.equal(typeof t.badges.Trending, "string");
  }
});

test("toWebpAsset converts local tool and studio raster assets to WebP safely", () => {
  assert.equal(
    toWebpAsset("/assets/tools/3d-pdf-compressor.png"),
    "/assets/tools/3d-pdf-compressor.webp",
  );
  assert.equal(
    toWebpAsset("/assets/tools/3d-xphantor-studio.jpg"),
    "/assets/tools/3d-xphantor-studio.webp",
  );
  assert.equal(toWebpAsset("/assets/aistudio/file_123.jpeg"), "/assets/aistudio/file_123.webp");
  assert.equal(toWebpAsset("/assets/tools/already.webp"), "/assets/tools/already.webp");
  assert.equal(toWebpAsset("https://example.com/photo.png"), "https://example.com/photo.png");
  assert.equal(toWebpAsset("/favicon.svg"), "/favicon.svg");
  assert.equal(toWebpAsset(""), "/assets/tools/3d-image-compressor.webp");
});

test("computeThemeRippleRadius covers farthest viewport corner", () => {
  assert.equal(computeThemeRippleRadius(0, 0, 300, 400), 500);
  assert.equal(computeThemeRippleRadius(150, 200, 300, 400), 250);
  assert.ok(computeThemeRippleRadius(1400, 32, 1440, 900) >= Math.hypot(1400, 868));
});

test("all languages include Your Favorites heading and 3-step Welcome Tour", () => {
  assert.equal(getTranslations("en").sections.savedTitle, "Your Favorites");
  for (const code of ["en", "mr", "hi"] as const) {
    const t = getTranslations(code);
    assert.equal(t.tour.steps.length, 3);
    assert.ok(t.tour.skip.length > 0);
    assert.ok(t.tour.next.length > 0);
    assert.ok(t.tour.done.length > 0);
    for (const step of t.tour.steps) {
      assert.ok(step.title.length > 0);
      assert.ok(step.body.length > 0);
    }
  }
});

test("Marathi and Hindi translate core site sections and do not leave English stubs", () => {
  for (const code of ["mr", "hi"] as const) {
    const t = getTranslations(code);
    assert.notEqual(t.nav.signIn, "Sign in");
    assert.notEqual(t.stats.noUploadValue, "No Upload");
    assert.notEqual(t.sections.playAllGames, `Play All ${TOTAL_GAMES_COUNT} Games`);
    assert.notEqual(t.sections.privacy, "Privacy");
    assert.notEqual(t.sections.terms, "Terms");
    assert.notEqual(t.why.fastTitle, "Fast");
    assert.notEqual(t.why.privateTitle, "Private");
    assert.notEqual(t.why.freeTitle, "Free");
    assert.notEqual(t.why.noSignupTitle, "No Signup");
    assert.notEqual(t.userMenu.signIn, "Sign in");
    assert.notEqual(t.searchPalette.quickActions, "Quick Actions");
    assert.notEqual(t.directory.title, "Every ToolNami tool in one place");
    assert.notEqual(t.gamesPage.bestScores, "Your Best Scores");
  }
});
