/*
 * Analytics com consentimento (LGPD).
 *
 * - Os IDs vêm de window.NC, gerado no build a partir de variáveis de ambiente
 *   (NC_GTM_ID, NC_GA4_ID, NC_GOOGLE_ADS_ID, NC_META_PIXEL_ID). Sem nenhum ID,
 *   nada é carregado e o aviso de cookies não aparece.
 * - Google Consent Mode v2 começa com tudo negado. As tags só são carregadas
 *   depois que o visitante clica em "Aceitar".
 * - Os eventos sempre entram no dataLayer (não sai nada do navegador antes do
 *   consentimento). Com GTM, configure as tags a partir desses eventos.
 *
 * Eventos: whatsapp_click, contact_form_submit, diagnostic_start, diagnostic_complete,
 *          portfolio_view, service_view, cta_click, scroll_depth.
 */
(() => {
    const cfg = window.NC || {};
    const CHAVE = 'nc-consentimento';
    const ativo = Boolean(cfg.gtm || cfg.ga4 || cfg.ads || cfg.metaPixel);
    const corpo = document.body;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    const gtag = window.gtag;

    gtag('consent', 'default', {
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied',
        analytics_storage: 'denied',
        wait_for_update: 500,
    });

    const ler = () => { try { return localStorage.getItem(CHAVE); } catch { return null; } };
    const salvar = (v) => { try { localStorage.setItem(CHAVE, v); } catch { /* navegador sem storage */ } };
    const script = (src) => {
        const s = document.createElement('script');
        s.async = true;
        s.src = src;
        document.head.appendChild(s);
    };

    let carregado = false;
    const carregar = () => {
        if (carregado || !ativo) return;
        carregado = true;
        gtag('consent', 'update', {
            ad_storage: 'granted',
            ad_user_data: 'granted',
            ad_personalization: 'granted',
            analytics_storage: 'granted',
        });

        if (cfg.gtm) {
            window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
            script('https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(cfg.gtm));
        } else if (cfg.ga4 || cfg.ads) {
            script('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(cfg.ga4 || cfg.ads));
            gtag('js', new Date());
            if (cfg.ga4) gtag('config', cfg.ga4);
            if (cfg.ads) gtag('config', cfg.ads);
        }

        if (cfg.metaPixel) {
            /* eslint-disable */
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
            document,'script','https://connect.facebook.net/en_US/fbevents.js');
            /* eslint-enable */
            window.fbq('init', cfg.metaPixel);
            window.fbq('track', 'PageView');
        }
    };

    // Eventos do Meta Pixel equivalentes aos nossos
    const metaPadrao = { whatsapp_click: 'Contact', contact_form_submit: 'Contact', diagnostic_complete: 'Lead' };

    const track = (evento, params = {}) => {
        const dados = { pagina_tipo: corpo.dataset.tipoPagina || '', pagina_slug: corpo.dataset.slug || '', ...params };
        window.dataLayer.push({ event: evento, ...dados });
        if (!carregado) return;
        if (!cfg.gtm && cfg.ga4) gtag('event', evento, dados);
        if (!cfg.gtm && cfg.ads && cfg.adsConversoes && cfg.adsConversoes[evento]) {
            gtag('event', 'conversion', { send_to: cfg.ads + '/' + cfg.adsConversoes[evento] });
        }
        if (window.fbq) {
            if (metaPadrao[evento]) window.fbq('track', metaPadrao[evento], dados);
            else window.fbq('trackCustom', evento, dados);
        }
    };
    window.ncTrack = track;

    // Aviso de cookies
    const banner = document.getElementById('consentimento');
    const mostrar = (sim) => { if (banner) banner.hidden = !sim; };
    if (ativo) {
        const escolha = ler();
        if (escolha === 'aceito') carregar();
        else if (escolha !== 'recusado') mostrar(true);
    }
    document.addEventListener('click', (e) => {
        const botao = e.target.closest('[data-consentimento], [data-consentimento-abrir]');
        if (!botao) return;
        if (botao.hasAttribute('data-consentimento-abrir')) { mostrar(true); return; }
        const aceitou = botao.dataset.consentimento === 'aceitar';
        const antes = ler();
        salvar(aceitou ? 'aceito' : 'recusado');
        mostrar(false);
        if (aceitou) carregar();
        else if (antes === 'aceito') location.reload(); // descarrega as tags já ativas
    });

    // ---- Eventos automáticos ----

    // Cliques: WhatsApp, e-mail e CTAs marcados com data-cta
    document.addEventListener('click', (e) => {
        const a = e.target.closest('a, button');
        if (!a) return;
        const href = a.getAttribute('href') || '';
        if (href.includes('wa.me/')) {
            track('whatsapp_click', { origem: a.dataset.origem || 'desconhecida' });
        } else if (a.dataset.cta) {
            track('cta_click', { cta: a.dataset.cta, destino: href });
        } else if (href.startsWith('mailto:')) {
            track('cta_click', { cta: a.dataset.origem || 'email', destino: 'email' });
        }
    }, { capture: true });

    // Visualização de página de serviço/segmento e de projeto
    const tipo = corpo.dataset.tipoPagina;
    if (tipo === 'servico' || tipo === 'segmento') track('service_view', { servico: corpo.dataset.slug, categoria: tipo });
    if (tipo === 'projeto') track('portfolio_view', { projeto: corpo.dataset.slug, local: 'pagina' });

    // Projetos vistos em listas (home, /projetos, landing pages): uma vez por projeto
    if ('IntersectionObserver' in window) {
        const vistos = new Set(tipo === 'projeto' ? [corpo.dataset.slug] : []);
        const obs = new IntersectionObserver((entradas) => {
            entradas.forEach((en) => {
                const slug = en.target.dataset.projeto;
                if (!en.isIntersecting || vistos.has(slug)) return;
                vistos.add(slug);
                obs.unobserve(en.target);
                track('portfolio_view', { projeto: slug, local: 'lista' });
            });
        }, { threshold: 0.4 });
        document.querySelectorAll('[data-projeto]').forEach((el) => obs.observe(el));
    }

    // Profundidade de rolagem
    const marcas = [25, 50, 75, 90];
    const atingidas = new Set();
    let pendente = false;
    const medir = () => {
        pendente = false;
        const total = document.documentElement.scrollHeight - innerHeight;
        if (total <= 0) return;
        const pct = (scrollY / total) * 100;
        marcas.forEach((m) => {
            if (pct >= m && !atingidas.has(m)) {
                atingidas.add(m);
                track('scroll_depth', { percentual: m });
            }
        });
    };
    addEventListener('scroll', () => { if (!pendente) { pendente = true; requestAnimationFrame(medir); } }, { passive: true });
})();
