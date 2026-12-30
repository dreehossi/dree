import { toUrl } from "./url";

export const MODAL_CSS = `
  dialog { width: min(600px, 92vw); padding: 0; border: 1px solid #2c2c33;
    border-radius: 16px; background: #18181b }
  dialog::backdrop { background: #000a; backdrop-filter: blur(4px) }
  dialog form { display: flex; flex-direction: column; gap: 12px; padding: 32px 24px 16px }
  dialog input { width: 100%; padding: 16px 24px; font-size: 18px; border-radius: 999px;
    text-align: center; background: #26262c }
  dialog input:focus { box-shadow: 0 0 0 2px #6366f1 }
  dialog small { text-align: right; font-size: 12px; color: #777 }
`;

export function createModal() {
  const dialog = document.createElement("dialog");
  const form = document.createElement("form");
  const input = document.createElement("input");
  const hint = document.createElement("small");

  input.placeholder = "Pesquisa aqui";
  input.onkeydown = (e) => e.stopPropagation();
  hint.textContent = "Enter ↵ pesquisar · Esc fechar";
  form.append(input, hint);
  dialog.append(form);

  form.onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    dialog.close();
    location.href = toUrl(input.value);
  };

  // clique fora fecha
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close();
  };

  const open = () => {
    if (!dialog.open) {
      input.value = "";
      dialog.showModal();
    }
    input.focus();
  };

  return { dialog, open };
}
