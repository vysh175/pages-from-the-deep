// One account for all your devices.
// Your password never leaves the device. It is turned into two different keys:
//   1. a sign-in key, which proves to Supabase that you are you
//   2. a secret key, which scrambles every page before it is sent
// Supabase only ever stores scrambled text, so nobody can read your journal there.
const Sync = (() => {
  const base = (SYNC.url || '').trim().replace(/\/+$/, '').replace(/\/rest\/v1$/, ''), apikey = (SYNC.key || '').trim();
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const write = (k, v) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v));
  const text = s => new TextEncoder().encode(s);
  const pack = b => { let s = ''; for (const x of new Uint8Array(b)) s += String.fromCharCode(x); return btoa(s); };
  const unpack = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  let session = read('journal-session'), status = '', onStatus = () => {};
  const tell = s => { status = s; onStatus(s); };

  /* ---- keys and scrambling ---- */
  async function stretch(password, label) {
    const k = await crypto.subtle.importKey('raw', text(password), 'PBKDF2', false, ['deriveBits']);
    return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text('pages-from-the-deep|' + label), iterations: 400000 }, k, 256);
  }
  let keys = null;
  const secrets = () => keys ||= (async () => {
    const raw = unpack(session.secret);
    return { page: await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']),
             name: await crypto.subtle.importKey('raw', raw, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']) };
  })();
  async function scramble(value) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const body = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, (await secrets()).page, text(JSON.stringify(value)));
    return pack(iv) + '.' + pack(body);
  }
  async function unscramble(s) {
    const [iv, body] = s.split('.');
    return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: unpack(iv) }, (await secrets()).page, unpack(body))));
  }
  const hide = async id => pack(await crypto.subtle.sign('HMAC', (await secrets()).name, text(id))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');

  /* ---- talking to Supabase ---- */
  async function ask(path, body) {
    let r; try { r = await fetch(base + path, { method: 'POST', headers: { apikey, 'Content-Type': 'application/json' }, body: JSON.stringify(body) }); }
    catch { throw Object.assign(Error('No connection right now.'), { offline: true }); }
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(Error(d.msg || d.error_description || d.message || 'Something went wrong (' + r.status + ').'), { code: r.status });
    return d;
  }
  const keep = d => { session = { ...session, access: d.access_token, refresh: d.refresh_token, until: Date.now() + (d.expires_in || 3600) * 1000, uid: d.user?.id || session.uid }; write('journal-session', session); };
  let renewing = null;
  async function token() {
    if (session.until - Date.now() > 60000) return session.access;
    renewing ||= ask('/auth/v1/token?grant_type=refresh_token', { refresh_token: session.refresh }).then(keep)
      .catch(e => { if (e.code === 400 || e.code === 401 || e.code === 403) { session = { ...session, expired: true }; write('journal-session', session); tell('Please sign in again to keep syncing.'); } throw e; }).finally(() => renewing = null);
    await renewing; return session.access;
  }
  async function table(query, options = {}) {
    const access = await token();
    const r = await fetch(base + '/rest/v1/journal' + query, { cache: 'no-store', ...options, headers: { apikey, Authorization: 'Bearer ' + access, 'Content-Type': 'application/json', ...options.headers } });
    if (!r.ok) throw Error('Sync problem (' + r.status + '): ' + ((await r.json().catch(() => ({}))).message || ''));
    return r;
  }

  /* ---- fetching what other devices wrote ---- */
  const pages = new Map(), listeners = [];
  let since = '', ready = false, busy = null;
  const clock = () => new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  const show = l => l.fn({ metadata: { fromCache: false }, docs: [...pages].filter(([id]) => id.startsWith(l.prefix)).map(([id, v]) => ({ id: id.slice(l.prefix.length), data: () => v })) });
  const pull = () => busy ||= (async () => {
    try {
      let changed = !ready, from = 0;
      const start = since;
      for (;;) {
        const rows = await (await table(`?select=id,data,saved,updated_at&order=updated_at.asc,id.asc&limit=500&offset=${from}` + (start ? '&updated_at=gte.' + encodeURIComponent(start) : ''))).json();
        for (const row of rows) {
          since = row.updated_at;
          let p; try { p = await unscramble(row.data); } catch { continue; }
          const old = pages.get(p.id);
          if (!old || (old.saved || 0) < (p.value.saved || 0)) { pages.set(p.id, p.value); changed = true; }
        }
        if (rows.length < 500) break; from += 500;
      }
      ready = true; tell('Synced at ' + clock() + '.'); listeners.forEach(l => { if (changed || l.again) show(l); });
    } catch (e) { if (!session?.expired) tell(navigator.onLine === false || e.offline || e instanceof TypeError ? 'Offline. Your pages are safe here and will sync later.' : e.message); }
    finally { busy = null; }
  })();
  async function send(id, value) {
    await table('?on_conflict=user_id,id', { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify({ id: await hide(id), data: await scramble({ id, value }), saved: value.saved || Date.now() }) });
    const old = pages.get(id); if (!old || (old.saved || 0) <= (value.saved || 0)) pages.set(id, value);
    tell('Synced at ' + clock() + '.');
  }
  const collection = path => {
    const prefix = path.endsWith('/lists/path') ? 'p:' : 'e:';
    const me = { limit: () => me, doc: id => ({ set: v => send(prefix + id, v) }),
      onSnapshot(fn) { const l = { fn, prefix, again: true }; listeners.push(l); if (ready) show(l); else pull(); return () => listeners.splice(listeners.indexOf(l), 1); } };
    return me;
  };
  const on = () => !!(base && apikey && session?.secret && !session.expired);
  if (on()) {
    const look = () => { if (!document.hidden) pull(); };
    setInterval(look, 20000); addEventListener('online', look); addEventListener('focus', look); document.addEventListener('visibilitychange', look);
  }
  // the journal asks for its storage in the same way it did inside Claude
  window.claude = { use: async name => !on() ? null : name === 'db' ? { collection } : name === 'user' ? { id: async () => session.uid } : null };

  async function enter(email, password, create) {
    email = email.trim().toLowerCase();
    if (!email.includes('@')) throw Error('Please type your email address.');
    if (password.length < 12) throw Error('Use at least 12 characters. Three or four random words work well.');
    const login = pack(await stretch(password, 'sign-in|' + email)), secret = pack(await stretch(password, 'pages|' + email));
    const d = await ask(create ? '/auth/v1/signup' : '/auth/v1/token?grant_type=password', { email, password: login });
    if (!d.access_token) throw Error('Account made. Confirm it from the email you were sent, then sign in.');
    session = { email, secret }; keys = null; keep(d);
    // everything already on this device joins the account
    write('bloop-pending', Object.keys(read('bloop-entries') || {})); write('sea-path-pending', Object.keys(read('sea-path') || {})); write('sync-merge-pages', true); write('sync-merge-path', true);
  }
  return { set: !!(base && apikey), on, enter, email: () => session?.email || '', expired: () => !!session?.expired,
    leave() { ask('/auth/v1/logout', {}).catch(() => {}); session = null; write('journal-session', null); },
    async peek(id) { await pull(); return pages.get(id); },
    watch(fn) { onStatus = fn; fn(status); }, now: pull };
})();
