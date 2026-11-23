import test from "node:test";
import assert from "node:assert/strict";
import { trackCampaign } from "../campaign-analytics.js";

function documentStub() {
  const frames = [];
  return {
    frames,
    getElementById: id => frames.find(frame => frame.id === id),
    createElement: tag => ({ tag, setAttribute(name, value) { this[name] = value; } }),
    body: { append: frame => frames.push(frame) },
  };
}

test("only one exact, unambiguous Xanadu label is counted", () => {
  for (const search of ["", "?ref=other", "?ref=XANADU", "?ref=", "?ref=xanadu&ref=other", "?ref=xanadu&ref=xanadu", "?ref=person%40example.com"]) {
    const document = documentStub();
    trackCampaign({ search }, document);
    assert.equal(document.frames.length, 0, search);
  }
});

test("one fixed anonymous counter, no parameter forwarding or duplicate mounting", () => {
  const location = { search: "?ref=xanadu&email=private%40example.com", href: "unchanged" };
  const document = documentStub();
  trackCampaign(location, document);
  trackCampaign(location, document);
  assert.equal(document.frames.length, 1);
  const [frame] = document.frames;
  assert.equal(frame.src, "./campaign-xanadu.html");
  assert.equal(frame.referrerPolicy, "no-referrer");
  assert.equal(frame.hidden, true);
  assert.equal(frame.tabIndex, -1);
  assert.equal(frame["aria-hidden"], "true");
  assert.equal(location.href, "unchanged");
});
