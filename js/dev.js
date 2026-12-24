/* For testers: press ` or add #dev to the address, and type the code. Without it there's nothing here to use. */
(function () {
  const GH = window.GH, un = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), CK = 'glasshouse.dev.code';
  let box = null, busy = false;
  const keep = (v) => { try { if (v === undefined) return localStorage.getItem(CK); if (v) localStorage.setItem(CK, v); else localStorage.removeItem(CK); } catch (e) {} return null; };
  const load = () => GH.DEVBOX ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'js/devbox.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  async function open(code) {
    await load();
    const B = GH.DEVBOX, k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: un(B.s), iterations: B.n, hash: 'SHA-256' }, await crypto.subtle.importKey('raw', new TextEncoder().encode(code), 'PBKDF2', false, ['deriveKey']), { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const z = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(B.i) }, k, un(B.d)), t = await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    const s = document.createElement('script'); s.textContent = t; document.body.appendChild(s);
  }
  async function go(code) {
    if (busy) return false; busy = true;
    try { code = code.trim().toLowerCase().replace(/\s+/g, '-'); await open(code); keep(code); if (box) box.remove(); box = null; return true; } catch (e) { return false; } finally { busy = false; }
  }
  async function ask() {
    if (GH.DEVFLIP) return GH.DEVFLIP();
    if (box) { box.remove(); box = null; return; }
    const old = keep(); if (old && (await go(old))) return; if (old) keep('');
    box = document.createElement('form'); box.className = 'devask'; box.innerHTML = '<input type="password" placeholder="Code" aria-label="Code" autocomplete="off"><button>Open</button>';
    box.onclick = (e) => e.stopPropagation();
    box.onsubmit = async (e) => { e.preventDefault(); const i = box.querySelector('input'); if (!(await go(i.value)) && box) { i.value = ''; i.placeholder = 'That’s not it'; i.focus(); } };
    document.body.appendChild(box); box.querySelector('input').focus();
  }
  addEventListener('keydown', (e) => { if (e.key !== '`' || (e.target.closest && e.target.closest('input, textarea') && !e.target.closest('.devask'))) return; e.preventDefault(); e.stopPropagation(); ask(); }, true);
  addEventListener('hashchange', () => { if (location.hash === '#dev') ask(); });
  if (location.hash === '#dev') ask();
})();
