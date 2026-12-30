import { createModal, MODAL_CSS } from "./modal";
import { toUrl } from "./url";

const CSS = `
  * { box-sizing: border-box; font: 14px system-ui; color: #e8e8ea }
  button, input { border: 0; background: none; outline: none }
  button { cursor: pointer; border-radius: 8px; padding: 6px 10px }
  button:hover { background: #26262b }
  [hidden] { display: none !important }

  .bar { position: fixed; top: 0; left: 0; right: 0; height: 48px; display: flex;
    align-items: center; gap: 4px; padding: 0 8px; background: #151518 }
  .bar form { flex: 1; display: flex }
  .bar input { flex: 1; min-width: 0; padding: 8px 12px; border-radius: 8px;
    background: #222227 }
  .open .bar { left: 200px }

  .side { position: fixed; top: 0; bottom: 0; left: 0; width: 200px; display: flex;
    flex-direction: column; gap: 4px; padding: 8px; background: #101012 }
  .side button { text-align: left }
  .side .last { margin-top: auto }
`;

function button(label: string, action: () => void, cls = "") {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.className = cls;
  b.onclick = action;
  return b;
}

function mount() {
  const page = document.documentElement;
  const host = document.createElement("div");
  host.style.cssText = "position:relative;z-index:2147483647";
  const shadow = host.attachShadow({ mode: "closed" });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(CSS + MODAL_CSS);
  shadow.adoptedStyleSheets = [sheet];

  const ui = document.createElement("div");
  const modal = createModal();

  const side = document.createElement("nav");
  side.className = "side";
  side.hidden = true;

  const openBtn = button("◧", () => toggle());

  function toggle() {
    side.hidden = !side.hidden;
    openBtn.hidden = !side.hidden;
    ui.classList.toggle("open", !side.hidden);
    page.style.paddingLeft = side.hidden ? "0" : "200px";
  }

  const go = (url: string) => () => (location.href = url);
  side.append(
    button("◧", toggle),
    button("+ Tab", modal.open),
    button("GitHub", go("https://github.com")),
    button("YouTube", go("https://youtube.com")),
    button("Settings", () => alert("Ctrl+S pesquisar\nCtrl+B barra lateral"), "last"),
  );

  const form = document.createElement("form");
  const address = document.createElement("input");
  address.placeholder = "Pesquisa";
  address.value = location.protocol === "https:" ? location.href : "";
  address.onfocus = () => address.select();
  address.onkeydown = (e) => e.stopPropagation();
  form.append(address);
  form.onsubmit = (e) => {
    e.preventDefault();
    if (address.value.trim()) location.href = toUrl(address.value);
  };

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.append(
    openBtn,
    button("‹", () => history.back()),
    button("›", () => history.forward()),
    button("○", () => location.reload()),
    form,
  );

  ui.append(bar, side, modal.dialog);
  shadow.append(ui);
  page.append(host);
  page.style.paddingTop = "48px";

  addEventListener("keydown", (e) => {
    if (!e.ctrlKey) return;
    const key = e.key.toLowerCase();
    if (key === "s") {
      e.preventDefault();
      modal.open();
    } else if (key === "b") {
      e.preventDefault();
      toggle();
    }
  }, true);

  addEventListener("click", (e) => {
    const link = (e.target as Element).closest?.('a[target="_blank"]');
    if (link instanceof HTMLAnchorElement) {
      e.preventDefault();
      location.href = link.href;
    }
  });
}

if (document.readyState === "loading") addEventListener("DOMContentLoaded", mount);
else mount();
