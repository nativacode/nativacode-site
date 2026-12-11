// Carrega a campanha e aplica as edições de texto (overrides.json e, no painel, rascunhos locais).
export async function loadCampaign({ draft = false } = {}) {
  const base = await (await fetch(new URL('./campanha.json', import.meta.url), { cache: 'no-store' })).json();
  let saved = {};
  try { saved = await (await fetch(new URL('./overrides.json', import.meta.url), { cache: 'no-store' })).json(); } catch {}
  let local = {};
  if (draft) { try { local = JSON.parse(localStorage.getItem('nc-stories-drafts') || '{}'); } catch {} }
  for (const d of base.dias) for (const s of d.stories) {
    const o = { ...(saved[s.id] || {}), ...(local[s.id] || {}) };
    if (Object.keys(o).length) s.fields = { ...s.fields, ...o };
  }
  return base;
}
