// Cloudflare does not report query parameters. Count the one allowlisted
// campaign on a separate fixed path, without forwarding any URL parameters.
export function trackCampaign(location, document) {
  const refs = new URLSearchParams(location.search).getAll("ref");
  if (refs.length !== 1 || refs[0] !== "xanadu") return;
  if (document.getElementById("campaign-analytics")) return;

  const frame = document.createElement("iframe");
  frame.id = "campaign-analytics";
  frame.title = "Anonymous campaign counter";
  frame.hidden = true;
  frame.tabIndex = -1;
  frame.setAttribute("aria-hidden", "true");
  frame.referrerPolicy = "no-referrer";
  frame.src = "./campaign-xanadu.html";
  document.body.append(frame);
}

if (typeof window !== "undefined") trackCampaign(window.location, document);
