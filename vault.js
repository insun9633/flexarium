// =====================================================================
// Flexarium · 데이터/계정 계층 (Vault)  — 글로벌 기획서 2026-12-03 기준
//  · config.js 에 Supabase 값이 있으면 실제 DB(supabase/schema.sql)를 사용
//  · 비어 있으면 "체험 모드": 같은 규칙을 이 브라우저 저장소로 흉내 냅니다
//  · 화면 코드는 Vault.* 만 부르므로 백엔드를 바꿔도 화면은 그대로입니다
//  · 모든 쓰기 함수는 {ok:true,...} 또는 {ok:false,error:'코드'} 를 돌려줍니다
//
//  계정 흐름 (기획서 5쪽)
//   비회원: 처음엔 세션 없음 → 글·댓글·반응 시 약관 확인 → 익명 세션 발급
//   회원:   이메일 → 일회용 코드 → (새 계정이면) 약관 동의 + 닉네임 → 익명 기록을 계정으로 이관
// =====================================================================
const Vault = (() => {
  const cfg = window.BV_CONFIG || {};
  const useSupabase = Boolean(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);
  const TERMS = cfg.TERMS_VERSION || 'v1';
  const MAX_IMAGES = 10;           // 카드당 사진 수. 바꿀 때 schema.sql 의 max_images() 와 함께 수정
  const BUCKET = 'card-images';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const NICK_RE = /^[\p{L}\p{N}]{2,10}$/u, BANNED = /(관리자|운영자|ㅇㅇ)/;
  const listeners = new Set();
  let me = null;                   // {id, isAnonymous, email, nickname, termsVersion, locale, currency, rights:{adFree,gold}}

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
    del(k) { try { localStorage.removeItem(k); } catch {} }
  };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)));
  const fail = (error, extra) => ({ ok: false, error, ...extra });
  const emit = () => listeners.forEach(f => { try { f(me); } catch (e) { console.error(e); } });
  const nickRule = n => !NICK_RE.test(n || '') ? 'INVALID_NICKNAME' : BANNED.test(n) ? 'BANNED_NICKNAME' : null;

  // 이 기기 안의 큰 저장소(IndexedDB): 체험 모드 사진과 작성 중 초안의 사진을 보관 (localStorage 5MB 한도 회피)
  const idb = (() => {
    let dbp = null;
    const open = () => dbp || (dbp = new Promise((res, rej) => {
      if (!window.indexedDB) return rej(new Error('NO_IDB'));
      const r = indexedDB.open('flexarium-local', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    }));
    const run = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => {
      const t = db.transaction('kv', mode), req = fn(t.objectStore('kv'));
      t.oncomplete = () => res(req ? req.result : undefined); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('STORAGE_FULL')); }); };
    return { get: k => run('readonly', s => s.get(k)), set: (k, v) => run('readwrite', s => s.put(v, k)), del: k => run('readwrite', s => s.delete(k)) };
  })();

  // 시제품 예시 환율 (기획서 3쪽, 2026-12-03 고정). 실서비스는 DB fx_rates 의 공시 환율 사용
  const FX = { date: '2026-12-03', krw: { KRW: 1, USD: 1400, JPY: 10, EUR: 1500 } };
  const toKRW = (amount, cur) => (amount == null || !FX.krw[cur]) ? null : Math.round(amount * FX.krw[cur]);

  // 샘플 카드(정적 예시)의 반응은 DB에 없으므로 이 기기에만 저장
  const sampleReactions = {
    all() { return store.get('bv2.sampleReactions', {}); },
    set(id, state) { const a = this.all(); a[id] = state; store.set('bv2.sampleReactions', a); }
  };
  const localHidden = {   // 신고한 샘플 카드 (이 기기에서 숨김)
    all() { return store.get('bv2.hiddenSamples', []); },
    add(id) { const a = this.all(); if (!a.includes(id)) a.push(id); store.set('bv2.hiddenSamples', a); }
  };

  // =================================================================
  // A. 체험 모드 (이 브라우저 안의 가짜 서버)
  // =================================================================
  const Demo = (() => {
    const KEY = 'bv2.db', demoUrls = new Map();
    const load = () => Object.assign({ users: [], posts: [], comments: [], reactions: [], reports: [], blocks: [], rights: [], codes: [] }, store.get(KEY, {}));
    const save = db => { if (!store.set(KEY, db)) throw new Error('STORAGE_FULL'); };
    const sid = () => store.get('bv2.session', null);
    const userOf = (db, id) => db.users.find(u => u.id === id);
    const hasRight = (db, uid, kind) => db.rights.some(r => r.user_id === uid && r.kind === kind && (!r.ends_at || r.ends_at > Date.now()));
    const profile = (db, u) => u && ({ id: u.id, isAnonymous: u.is_anonymous, email: u.email, nickname: u.nickname, termsVersion: u.terms_version,
      locale: u.locale, currency: u.display_currency, rights: { adFree: hasRight(db, u.id, 'ad_free'), gold: hasRight(db, u.id, 'gold_border') } });
    const ready = db => { const u = userOf(db, sid()); return !u ? 'NO_SESSION' : !u.terms_version ? 'TERMS_REQUIRED' : 'OK'; };
    const visibleTo = (db, uid) => p => p.status === 'visible' && !db.blocks.some(b => b.blocker_id === uid && b.blocked_id === p.user_id)
      && !db.reports.some(r => r.reporter_id === uid && r.target_type === 'post' && r.target_id === p.id);
    const publicPost = (db, p) => { const u = userOf(db, p.user_id), rs = db.reactions.filter(r => r.post_id === p.id);
      return { ...p, amount: p.amount_public ? p.amount : null, currency: p.amount_public ? p.currency : null, amount_krw: p.amount_public ? p.amount_krw : null,
        author_name: u?.nickname || null, author_is_guest: !u || u.is_anonymous, gold: p.gold_border || hasRight(db, p.user_id, 'gold_border'),
        respect_count: rs.filter(r => r.respect).length, up_count: rs.filter(r => r.vote === 1).length, down_count: rs.filter(r => r.vote === -1).length,
        comment_count: db.comments.filter(c => c.post_id === p.id && c.status === 'visible').length }; };
    return {
      mode: 'demo',
      async init() { const db = load(); return profile(db, userOf(db, sid())); },
      async startAnonymous() {
        const db = load(); let u = userOf(db, sid());
        if (!u) { u = { id: uuid(), is_anonymous: true, email: null, nickname: null, terms_version: null, created_at: Date.now() }; db.users.push(u); save(db); store.set('bv2.session', u.id); }
        return { ok: true, user: profile(db, u) };
      },
      async acceptTerms(v) { const db = load(), u = userOf(db, sid()); if (!u) return fail('NO_SESSION'); u.terms_version = v; u.terms_agreed_at = Date.now(); save(db); return { ok: true, user: profile(db, u) }; },
      async nicknameAvailable(n) { const db = load(); return !nickRule(n) && !db.users.some(u => u.nickname && u.nickname.toLowerCase() === n.toLowerCase()); },
      // 이메일 코드: 체험 모드에서는 메일 대신 코드를 돌려줘 화면에 보여 줍니다
      async requestCode(email) {
        const db = load(), code = String(Math.floor(100000 + Math.random() * 900000));
        db.codes = db.codes.filter(c => c.email !== email);   // 재발송 시 기존 코드 무효화
        db.codes.push({ email, code, expires: Date.now() + 10 * 60e3, attempts: 0 }); save(db);
        return { ok: true, demoCode: code, expiresAt: Date.now() + 10 * 60e3 };
      },
      async verifyCode(email, code) {
        const db = load(), c = db.codes.find(x => x.email === email);
        if (!c) return fail('CODE_REISSUE');
        if (c.expires < Date.now()) return fail('CODE_EXPIRED');
        if (c.attempts >= 5) return fail('CODE_REISSUE');
        if (c.code !== String(code).trim()) { c.attempts++; save(db); return fail(c.attempts >= 5 ? 'CODE_REISSUE' : 'CODE_WRONG', { remaining: 5 - c.attempts }); }
        db.codes = db.codes.filter(x => x !== c);
        const anon = userOf(db, sid()); let acct = db.users.find(u => !u.is_anonymous && u.email === email), isNew = false;
        if (!acct) { acct = { id: uuid(), is_anonymous: false, email, nickname: null, terms_version: null, created_at: Date.now() }; db.users.push(acct); isNew = true; }
        let moved = 0;
        if (anon && anon.is_anonymous && anon.id !== acct.id) {     // 익명 기록을 한 번에 이관
          db.posts.forEach(p => { if (p.user_id === anon.id) { p.user_id = acct.id; moved++; } });
          db.comments.forEach(c2 => { if (c2.user_id === anon.id) c2.user_id = acct.id; });
          db.reactions.filter(r => r.user_id === anon.id).forEach(r => {
            const mine = db.reactions.find(x => x.user_id === acct.id && x.post_id === r.post_id);
            if (mine) { mine.respect = mine.respect || r.respect; if (!mine.vote) mine.vote = r.vote; db.reactions.splice(db.reactions.indexOf(r), 1); } else r.user_id = acct.id;
          });
          db.blocks.forEach(b => { if (b.blocker_id === anon.id) b.blocker_id = acct.id; });
          db.reports.forEach(r => { if (r.reporter_id === anon.id) r.reporter_id = acct.id; });
          db.users = db.users.filter(u => u.id !== anon.id);
        }
        save(db); store.set('bv2.session', acct.id);
        return { ok: true, user: profile(db, acct), isNew: isNew || !acct.nickname, moved };
      },
      async completeProfile(nickname, terms) {
        const db = load(), u = userOf(db, sid());
        if (!u || u.is_anonymous) return fail('LOGIN_REQUIRED');
        if (nickRule(nickname)) return fail(nickRule(nickname));
        if (db.users.some(x => x.id !== u.id && x.nickname && x.nickname.toLowerCase() === nickname.toLowerCase())) return fail('NICKNAME_TAKEN');
        Object.assign(u, { nickname, terms_version: terms, terms_agreed_at: Date.now() }); save(db); return { ok: true, user: profile(db, u) };
      },
      async signOut() { store.del('bv2.session'); return { ok: true }; },
      async setPreferences(locale, currency) { const db = load(), u = userOf(db, sid()); if (!u) return fail('NO_SESSION'); if (locale) u.locale = locale; if (currency) u.display_currency = currency; save(db); return { ok: true, user: profile(db, u) }; },
      async listPosts() { const db = load(), posts = db.posts.filter(visibleTo(db, sid())).sort((a, b) => b.created_at - a.created_at).map(p => publicPost(db, p));
        await this.preloadImages(posts.flatMap(p => p.images || [])); return { ok: true, posts }; },
      async myReactions() { const db = load(); return Object.fromEntries(db.reactions.filter(r => r.user_id === sid()).map(r => [r.post_id, { respect: r.respect, vote: r.vote }])); },
      async createPost(i) {
        const db = load(), r = ready(db); if (r !== 'OK') return fail(r);
        const uid = sid(), dup = db.posts.find(p => p.user_id === uid && p.request_key === i.requestKey);
        if (dup) return { ok: true, id: dup.id, duplicate: true };
        if (!i.title || i.title.length > 60) return fail('INVALID_TITLE');
        if ((i.images || []).length && userOf(db, uid).is_anonymous) return fail('IMAGE_MEMBERS_ONLY');
        if ((i.images || []).length > MAX_IMAGES) return fail('IMAGE_INVALID');
        const has = i.amount != null && i.amount !== '';
        const p = { id: uuid(), user_id: uid, request_key: i.requestKey, country: i.country || null, lang: i.lang, category_key: i.category, tag_id: i.tag,
          title: i.title, body: i.body || '', amount: has ? Number(i.amount) : null, currency: has ? i.currency : null, amount_type: i.amountType,
          is_loss: Boolean(i.isLoss), amount_public: Boolean(i.amountPublic && has), amount_krw: has ? toKRW(Number(i.amount), i.currency) : null,
          fx_date: has ? FX.date : null, images: i.images || [], gold_border: false, status: 'visible', version: 1, created_at: Date.now(), updated_at: Date.now() };
        db.posts.push(p); save(db); return { ok: true, id: p.id };
      },
      async updatePost(id, patch) {
        const db = load(), p = db.posts.find(x => x.id === id && x.status !== 'deleted');
        if (!p) return fail('NOT_FOUND'); if (p.user_id !== sid()) return fail('FORBIDDEN');
        if (!patch.title || patch.title.length > 60) return fail('INVALID_TITLE');
        if (patch.images && patch.images.length && userOf(db, p.user_id).is_anonymous) return fail('IMAGE_MEMBERS_ONLY');
        Object.assign(p, { title: patch.title, body: patch.body || '', version: p.version + 1, updated_at: Date.now() }, patch.images ? { images: patch.images } : {});
        save(db); return { ok: true };
      },
      async deletePost(id) { const db = load(), p = db.posts.find(x => x.id === id && x.user_id === sid() && x.status !== 'deleted'); if (!p) return fail('FORBIDDEN'); p.status = 'deleted'; save(db); return { ok: true }; },
      async setReaction(postId, s) {
        const db = load(), r = ready(db); if (r !== 'OK') return fail(r);
        let row = db.reactions.find(x => x.post_id === postId && x.user_id === sid());
        if (!row) { row = { post_id: postId, user_id: sid() }; db.reactions.push(row); }
        Object.assign(row, { respect: Boolean(s.respect), vote: s.vote | 0, updated_at: Date.now() }); save(db); return { ok: true };
      },
      async listComments(postId) { const db = load(), uid = sid();
        return { ok: true, comments: db.comments.filter(c => c.post_id === postId && c.status === 'visible' && !db.blocks.some(b => b.blocker_id === uid && b.blocked_id === c.user_id))
          .map(c => { const u = userOf(db, c.user_id); return { ...c, author_name: u?.nickname || null, author_is_guest: !u || u.is_anonymous }; }) }; },
      async addComment(postId, body, requestKey) {
        const db = load(), r = ready(db); if (r !== 'OK') return fail(r);
        if (db.comments.some(c => c.user_id === sid() && c.request_key === requestKey)) return { ok: true, duplicate: true };
        if (!body || body.length > 500) return fail('INVALID_BODY');
        db.comments.push({ id: uuid(), post_id: postId, user_id: sid(), request_key: requestKey, body, status: 'visible', created_at: Date.now() }); save(db); return { ok: true };
      },
      async deleteComment(id) { const db = load(), c = db.comments.find(x => x.id === id && x.user_id === sid()); if (!c) return fail('FORBIDDEN'); c.status = 'deleted'; save(db); return { ok: true }; },
      async report(type, id, reason) {
        const db = load(); if (!sid()) return fail('NO_SESSION');
        if (db.reports.some(r => r.target_type === type && r.target_id === id && r.reporter_id === sid())) return fail('ALREADY_REPORTED');
        db.reports.push({ target_type: type, target_id: id, reporter_id: sid(), reason, status: 'pending', priority: reason === 'personal_info' ? 1 : 2, created_at: Date.now() }); save(db); return { ok: true };
      },
      async block(userId) { const db = load(); if (!sid()) return fail('NO_SESSION'); if (userId === sid()) return fail('INVALID');
        if (!db.blocks.some(b => b.blocker_id === sid() && b.blocked_id === userId)) db.blocks.push({ blocker_id: sid(), blocked_id: userId, created_at: Date.now() }); save(db); return { ok: true }; },
      async unblock(userId) { const db = load(); db.blocks = db.blocks.filter(b => !(b.blocker_id === sid() && b.blocked_id === userId)); save(db); return { ok: true }; },
      async blockedUsers() { const db = load(); return db.blocks.filter(b => b.blocker_id === sid()).map(b => ({ user_id: b.blocked_id, nickname: userOf(db, b.blocked_id)?.nickname || null, blocked_at: b.created_at })); },
      // 체험 모드 전용: 결제 없이 권리 켜고 끄기 / 영상 보상 지급
      async previewRight(kind, on) { const db = load(), u = userOf(db, sid()); if (!u || u.is_anonymous) return fail('LOGIN_REQUIRED');
        db.rights = db.rights.filter(r => !(r.user_id === u.id && r.kind === kind)); if (on) db.rights.push({ user_id: u.id, kind, ends_at: Date.now() + 30 * 864e5 });
        save(db); return { ok: true, user: profile(db, u) }; },
      async grantPostGold(postId) { const db = load(), p = db.posts.find(x => x.id === postId && x.user_id === sid()); if (!p) return fail('NOT_FOUND'); p.gold_border = true; save(db); return { ok: true }; },
      imageMaxSide: 1280,
      async uploadImage(blob) {
        const path = sid() + '/' + uuid() + (blob.type === 'image/webp' ? '.webp' : '.jpg');
        try { await idb.set('img:' + path, blob); demoUrls.set(path, URL.createObjectURL(blob)); return { ok: true, path }; }
        catch { return fail('STORAGE_FULL'); }
      },
      imageUrl: path => demoUrls.get(path) || store.get('bv2.img.' + path, ''),
      async preloadImages(paths) {   // 화면에 그리기 전에 기기 저장소의 사진을 주소로 바꿔 둡니다
        await Promise.all(paths.filter(p => !demoUrls.has(p)).map(async p => { try { const b = await idb.get('img:' + p); if (b) demoUrls.set(p, URL.createObjectURL(b)); } catch {} }));
      },
      async removeImages(paths) { for (const p of paths) { store.del('bv2.img.' + p); try { await idb.del('img:' + p); } catch {} const u = demoUrls.get(p); if (u) URL.revokeObjectURL(u); demoUrls.delete(p); } return { ok: true }; }
    };
  })();

  // =================================================================
  // B. Supabase 모드 (실제 DB). 대시보드 설정은 README 참고
  // =================================================================
  const Supa = (() => {
    let sb = null;
    const rpc = async (fn, args) => { try { const { data, error } = await sb.rpc(fn, args); if (error) { console.error(fn, error); return fail('NETWORK'); } return data; } catch (e) { console.error(e); return fail('NETWORK'); } };
    function loadLib() {
      if (window.supabase) return Promise.resolve();
      return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js'; s.onload = res; s.onerror = () => rej(new Error('supabase-js')); document.head.append(s); });
    }
    async function profile() {
      const { data: { session } } = await sb.auth.getSession(); if (!session) return null;
      const { data: u } = await sb.from('users').select('*').eq('id', session.user.id).maybeSingle();
      const rights = await rpc('my_rights', {}); const pv = store.get('bv2.previewRights.' + session.user.id, {});
      return { id: session.user.id, isAnonymous: session.user.is_anonymous ?? u?.is_anonymous ?? true, email: u?.email || session.user.email || null, nickname: u?.nickname || null,
        termsVersion: u?.terms_version || null, locale: u?.locale || null, currency: u?.display_currency || null,
        rights: { adFree: Boolean(rights?.ad_free || pv.ad_free), gold: Boolean(rights?.gold_border || pv.gold_border) }, preview: pv };
    }
    return {
      mode: 'supabase',
      async init() { await loadLib(); sb = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, { auth: { persistSession: true, autoRefreshToken: true } }); return profile(); },
      async startAnonymous() {   // Supabase: Authentication → Allow anonymous sign-ins 켜기
        const { data: { session } } = await sb.auth.getSession();
        if (!session) { const { error } = await sb.auth.signInAnonymously(); if (error) { console.error(error); return fail('NETWORK'); } }
        return { ok: true, user: await profile() };
      },
      async acceptTerms(v) { const r = await rpc('accept_terms', { p_version: v }); return r?.ok ? { ok: true, user: await profile() } : r; },
      async nicknameAvailable(n) { return (await rpc('nickname_available', { p_nickname: n })) === true; },
      async requestCode(email) {
        // 익명 기록이 있으면 이관표를 먼저 받아 둡니다 (코드 인증 후 새 세션에서 사용)
        const { data: { session } } = await sb.auth.getSession();
        if (session?.user?.is_anonymous) { const t = await rpc('create_merge_ticket', {}); if (t?.ok) sessionStorage.setItem('bv2.mergeTicket', t.ticket); }
        const { error } = await sb.auth.signInWithOtp({ email, options: { shouldCreateUser: true } });
        return error ? fail(/rate|seconds/i.test(error.message) ? 'CODE_TOO_SOON' : 'NETWORK') : { ok: true, expiresAt: Date.now() + 10 * 60e3 };
      },
      async verifyCode(email, code) {
        const { error } = await sb.auth.verifyOtp({ email, token: String(code).trim(), type: 'email' });
        if (error) return fail(/expired/i.test(error.message) ? 'CODE_EXPIRED' : 'CODE_WRONG');
        let moved = 0; const ticket = sessionStorage.getItem('bv2.mergeTicket');
        if (ticket) { const r = await rpc('redeem_merge_ticket', { p_ticket: ticket }); if (r?.ok) { moved = r.moved_posts || 0; sessionStorage.removeItem('bv2.mergeTicket'); } }
        const user = await profile(); return { ok: true, user, isNew: !user?.nickname, moved };
      },
      async completeProfile(nickname, terms) { const r = await rpc('complete_profile', { p_nickname: nickname, p_terms_version: terms }); return r?.ok ? { ok: true, user: await profile() } : r; },
      async signOut() { await sb.auth.signOut(); return { ok: true }; },
      async setPreferences(locale, currency) { const r = await rpc('set_preferences', { p_locale: locale || null, p_currency: currency || null }); return r?.ok ? { ok: true, user: await profile() } : r; },
      async listPosts() { const { data, error } = await sb.from('posts_public').select('*').order('created_at', { ascending: false }).limit(300); return error ? fail('NETWORK') : { ok: true, posts: data.map(p => ({ ...p, created_at: Date.parse(p.created_at) })) }; },
      async myReactions() { const { data: { session } } = await sb.auth.getSession(); if (!session) return {}; const { data } = await sb.from('reactions').select('post_id,respect,vote').eq('user_id', session.user.id); return Object.fromEntries((data || []).map(r => [r.post_id, { respect: r.respect, vote: r.vote }])); },
      async createPost(i) { return rpc('create_post', { p_request_key: i.requestKey, p_country: i.country || '', p_lang: i.lang, p_category: i.category, p_tag: i.tag, p_title: i.title, p_body: i.body || '', p_amount: i.amount === '' ? null : i.amount, p_currency: i.currency, p_amount_type: i.amountType, p_is_loss: Boolean(i.isLoss), p_amount_public: Boolean(i.amountPublic), p_images: i.images || [] }); },
      async updatePost(id, p) { return rpc('update_post', { p_id: id, p_title: p.title, p_body: p.body || '', p_images: p.images || null }); },
      async deletePost(id) { return rpc('delete_post', { p_id: id }); },
      async setReaction(postId, s) { return rpc('set_reaction', { p_post_id: postId, p_respect: Boolean(s.respect), p_vote: s.vote | 0 }); },
      async listComments(postId) { const { data, error } = await sb.from('comments_public').select('*').eq('post_id', postId).order('created_at'); return error ? fail('NETWORK') : { ok: true, comments: data }; },
      async addComment(postId, body, requestKey) { return rpc('add_comment', { p_post_id: postId, p_body: body, p_request_key: requestKey }); },
      async deleteComment(id) { return rpc('delete_comment', { p_id: id }); },
      async report(type, id, reason) { return rpc('report_content', { p_type: type, p_id: id, p_reason: reason }); },
      async block(userId) { return rpc('block_user', { p_user: userId }); },
      async unblock(userId) { return rpc('unblock_user', { p_user: userId }); },
      async blockedUsers() { const r = await rpc('my_blocked_users', {}); return Array.isArray(r) ? r : []; },
      // 결제 연동 전: 이 기기에서만 미리보기. 실서비스는 스토어 결제 → 서버 검증 → entitlements
      async previewRight(kind, on) { const { data: { session } } = await sb.auth.getSession(); if (!session || session.user.is_anonymous) return fail('LOGIN_REQUIRED');
        const k = 'bv2.previewRights.' + session.user.id, pv = store.get(k, {}); pv[kind] = on; store.set(k, pv); return { ok: true, user: await profile() }; },
      async grantPostGold() { return fail('SERVER_ONLY'); },   // 광고 서버 검증(SSV) 후 서버가 grant_post_gold 호출
      imageMaxSide: 1600,
      async uploadImage(blob) { const { data: { session } } = await sb.auth.getSession(); const path = session.user.id + '/' + uuid() + (blob.type === 'image/webp' ? '.webp' : '.jpg');
        const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: blob.type, cacheControl: '31536000' }); return error ? fail('UPLOAD_FAILED') : { ok: true, path }; },
      imageUrl: path => cfg.SUPABASE_URL.replace(/\/$/, '') + '/storage/v1/object/public/' + BUCKET + '/' + path.split('/').map(encodeURIComponent).join('/'),
      async removeImages(paths) { if (paths.length) await sb.storage.from(BUCKET).remove(paths); return { ok: true }; }
    };
  })();

  const B = useSupabase ? Supa : Demo;
  const setMe = u => { me = u || null; emit(); };
  const wrap = async (p) => { try { const r = await p; if (r?.user !== undefined) setMe(r.user); return r; } catch (e) { console.error(e); return fail(e.message === 'STORAGE_FULL' ? 'STORAGE_FULL' : 'NETWORK'); } };

  // =================================================================
  // 화면에서 쓰는 공개 함수
  // =================================================================
  return {
    mode: B.mode, TERMS, MAX_IMAGES, FX, toKRW,
    get imageMaxSide() { return B.imageMaxSide; },
    me: () => me,
    isMember: () => Boolean(me && !me.isAnonymous && me.nickname),
    // 이메일 인증은 했지만 닉네임·약관 단계를 마치지 않은 계정
    needsProfile: () => Boolean(me && !me.isAnonymous && !me.nickname),
    rights: () => me?.rights || { adFree: false, gold: false },
    onChange: f => listeners.add(f),
    async init() { try { me = await B.init(); return { ok: true }; } catch (e) { console.error(e); me = null; return fail('NETWORK'); } },
    validateEmail: e => EMAIL_RE.test((e || '').trim()) ? null : 'INVALID_EMAIL',
    validateNickname: nickRule,
    async checkNickname(n) { const bad = nickRule(n); if (bad) return bad; return (await B.nicknameAvailable(n)) ? null : 'NICKNAME_TAKEN'; },
    // 비회원이 처음 쓰기 동작을 할 때: 익명 세션 + 약관 동의
    needsTerms: () => !me || me.termsVersion !== TERMS,
    async acceptTermsAsGuest() { if (!me) { const s = await wrap(B.startAnonymous()); if (!s.ok) return s; } return wrap(B.acceptTerms(TERMS)); },
    requestCode: email => { const bad = EMAIL_RE.test((email || '').trim()) ? null : 'INVALID_EMAIL'; return bad ? Promise.resolve(fail(bad)) : B.requestCode(email.trim().toLowerCase()); },
    verifyCode: (email, code) => wrap(B.verifyCode(email.trim().toLowerCase(), code)),
    async completeProfile(nickname) { const bad = nickRule(nickname); if (bad) return fail(bad); return wrap(B.completeProfile(nickname, TERMS)); },
    async signOut() { await B.signOut(); setMe(null); return { ok: true }; },
    setPreferences: (locale, currency) => me ? wrap(B.setPreferences(locale, currency)) : Promise.resolve({ ok: false }),
    listPosts: () => B.listPosts(),
    myReactions: () => (me ? B.myReactions() : Promise.resolve({})),
    createPost: i => wrap(B.createPost(i)),
    updatePost: (id, p) => wrap(B.updatePost(id, p)),
    deletePost: id => wrap(B.deletePost(id)),
    // 반응: 샘플 카드는 이 기기에, 실제 글은 DB에 "최종 상태"로 저장
    sampleReactions: () => sampleReactions.all(),
    async setReaction(postId, state, isSample) { if (isSample) { sampleReactions.set(postId, state); return { ok: true }; } return wrap(B.setReaction(postId, state)); },
    listComments: id => B.listComments(id),
    addComment: (id, body, key) => wrap(B.addComment(id, body, key)),
    deleteComment: id => wrap(B.deleteComment(id)),
    async report(type, id, reason, isSample) {
      if (isSample) { localHidden.add(id); return { ok: true }; }
      if (!me) { const s = await wrap(B.startAnonymous()); if (!s.ok) return s; }
      return wrap(B.report(type, id, reason));
    },
    hiddenSamples: () => localHidden.all(),
    async block(userId) { if (!me) { const s = await wrap(B.startAnonymous()); if (!s.ok) return s; } return wrap(B.block(userId)); },
    unblock: id => wrap(B.unblock(id)),
    blockedUsers: () => (me ? B.blockedUsers() : Promise.resolve([])),
    previewRight: (kind, on) => wrap(B.previewRight(kind, on)),
    grantPostGold: id => wrap(B.grantPostGold(id)),
    async uploadImage(blob) { if (!this.isMember()) return fail('IMAGE_MEMBERS_ONLY'); return B.uploadImage(blob); },
    imageUrl: path => (path ? B.imageUrl(path) : ''),
    removeImages: paths => (paths?.length ? B.removeImages(paths) : Promise.resolve({ ok: true })),
    newKey: uuid,
    // 작성 중 초안의 사진 (이 기기에만). 등록에 실패해도 사진이 남도록
    draftPhotos: {
      async save(blobs) { try { await idb.set('draft-photos', blobs); return true; } catch { return false; } },
      async load() { try { return (await idb.get('draft-photos')) || []; } catch { return []; } },
      async clear() { try { await idb.del('draft-photos'); } catch {} }
    }
  };
})();
