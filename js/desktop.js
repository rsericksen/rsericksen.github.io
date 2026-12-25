/* THE SECRET FLOOR: a whole desktop (desktop.html) behind a globe nobody asked you to click. */
{
  document.getElementById("site-name").textContent = `${CONTENT.name}, ${CONTENT.role}`;
  const goHome = () => { location.href = "index.html"; };
  const { labels } = Shell;
  const opener = (id) => [APPS[id].icon, labels[id], () => WM.open(id)];
  const shown = ["about", "resume", "projects", "skills", "contact"].filter((id) => id === "about" || !Array.isArray(CONTENT[id]) || CONTENT[id].length);
  const about = () => WM.open("about");

  // Icons open on one click, so nobody has to guess
  for (const id of [...shown, "mines", "bin"])
    document.getElementById("icons").append(h("button", { type: "button", class: "desk-icon", onclick: () => WM.open(id) }, icon(APPS[id].icon), h("span", {}, labels[id])));

  Shell.startMenu([
    ...shown.map(opener), null,
    ...["mines", "display"].map(opener), null,
    ["link", "Back to homepage", goHome],
    ["shutdown", "Shut Down...", () => Shell.shutDown(about)],
  ]);

  // Links like desktop.html#resume open straight to that window
  const fromHash = () => (Object.hasOwn(APPS, location.hash.slice(1)) ? location.hash.slice(1) : null);
  addEventListener("hashchange", () => { const id = fromHash(); if (id) WM.open(id); });

  let seen = true;
  try { seen = sessionStorage.getItem("booted"); sessionStorage.setItem("booted", "1"); } catch { /* private mode */ }
  const linked = fromHash();
  if (linked || seen || matchMedia("(prefers-reduced-motion: reduce)").matches) WM.open(linked || "about");
  else Shell.boot(about);
}
