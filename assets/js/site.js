/* Comportamento comum a todas as páginas. Os links de WhatsApp já saem prontos do build;
   aqui só atualizamos os que mudam com a interação. */
(() => {
    const WHATS = '5547920069763';
    const linkWhats = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
    const track = (evento, params) => window.ncTrack && window.ncTrack(evento, params);
    const $ = (sel, raiz = document) => raiz.querySelector(sel);
    const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

    // Menu mobile
    const menuBtn = $('.menu-btn');
    const menu = $('#menu');
    if (menuBtn && menu) {
        const fechar = () => {
            menu.classList.remove('aberto');
            menuBtn.setAttribute('aria-expanded', 'false');
            menuBtn.setAttribute('aria-label', 'Abrir menu');
        };
        menuBtn.addEventListener('click', () => {
            const aberto = menu.classList.toggle('aberto');
            menuBtn.setAttribute('aria-expanded', String(aberto));
            menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
        });
        $$('a', menu).forEach((a) => a.addEventListener('click', fechar));
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { fechar(); menuBtn.focus(); } });
    }

    // Borda do header e botão flutuante aparecem depois da primeira dobra
    const header = $('#topo');
    const flutuante = $('#wa-flutuante');
    let agendado = false;
    const aoRolar = () => {
        agendado = false;
        header.classList.toggle('rolou', scrollY > 20);
        if (flutuante) flutuante.classList.toggle('visivel', scrollY > innerHeight * 0.6);
    };
    addEventListener('scroll', () => { if (!agendado) { agendado = true; requestAnimationFrame(aoRolar); } }, { passive: true });
    aoRolar();

    // A mensagem do botão flutuante acompanha a seção na tela
    if (flutuante && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entradas) => {
            entradas.forEach((e) => {
                if (!e.isIntersecting) return;
                flutuante.href = linkWhats(e.target.dataset.waSecao);
                flutuante.dataset.origem = 'flutuante-' + (e.target.id || 'secao');
            });
        }, { rootMargin: '-45% 0px -45% 0px' });
        $$('[data-wa-secao]').forEach((s) => obs.observe(s));
    }

    // Dores: marcar e mandar no WhatsApp
    const dores = $$('.dor input');
    const doresTexto = $('#dores-texto');
    const doresBtn = $('#dores-btn');
    if (dores.length && doresTexto && doresBtn) {
        const atualizar = () => {
            const marcadas = dores.filter((d) => d.checked).map((d) => d.value);
            dores.forEach((d) => d.closest('.dor').classList.toggle('marcada', d.checked));
            doresTexto.innerHTML = marcadas.length === 0
                ? 'Se você marcou uma, <b>dá pra resolver.</b>'
                : marcadas.length === 1 ? 'Você marcou 1. <b>Dá pra resolver.</b>' : `Você marcou ${marcadas.length}. <b>Dá pra resolver todas.</b>`;
            doresBtn.href = linkWhats(marcadas.length
                ? `Olá! Conheci a NativaCode pelo site. Aqui na empresa acontece:\n${marcadas.map((m) => '• ' + m).join('\n')}\nGostaria de conversar sobre como resolver.`
                : 'Olá! Conheci a NativaCode pelo site. Me identifiquei com alguns problemas e gostaria de conversar.');
        };
        dores.forEach((d) => d.addEventListener('change', atualizar));
        atualizar();
    }

    // Calculadora do processo manual
    const campos = { pessoas: $('#c-pessoas'), horas: $('#c-horas'), custo: $('#c-custo') };
    const calcBtn = $('#calc-btn');
    if (campos.pessoas && calcBtn) {
        const reais = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');
        const calcular = () => {
            const p = +campos.pessoas.value, h = +campos.horas.value, c = +campos.custo.value;
            const horasMes = (p * h * 52) / 12;
            const mes = horasMes * c;
            const ano = mes * 12;
            $('#o-pessoas').textContent = p;
            $('#o-horas').textContent = h + ' h';
            $('#o-custo').textContent = reais(c);
            $('#r-horas').textContent = Math.round(horasMes) + ' horas';
            $('#r-mes').textContent = reais(mes);
            $('#r-ano').textContent = reais(ano);
            calcBtn.href = linkWhats(`Olá! Conheci a NativaCode pelo site e fiz a conta: ${p} pessoa(s), ${h}h por semana cada, num processo manual. Dá uns ${reais(ano)} por ano. Gostaria de ver como reduzir isso.`);
        };
        Object.values(campos).forEach((i) => i.addEventListener('input', calcular));
        calcular();
    }

    // Formulário de contato: monta a mensagem e abre WhatsApp ou e-mail
    $$('[data-form-contato]').forEach((form) => {
        const erro = $('.form-erro', form);
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const canal = e.submitter && e.submitter.value === 'email' ? 'email' : 'whatsapp';
            const v = Object.fromEntries(new FormData(form));
            const ok = (v.nome || '').trim() && (v.mensagem || '').trim();
            erro.hidden = Boolean(ok);
            if (!ok) { (form.nome.value.trim() ? form.mensagem : form.nome).focus(); return; }
            const sobre = [v.empresa, v.segmento, v.cidade].map((x) => (x || '').trim()).filter(Boolean).join(', ');
            const msg = `Olá! Meu nome é ${v.nome.trim()}${sobre ? ` (${sobre})` : ''}. Conheci a NativaCode pelo site e preciso resolver:\n${v.mensagem.trim()}`;
            track('contact_form_submit', { canal, origem: form.dataset.origem || '' });
            if (canal === 'email') {
                location.href = `mailto:nativacode@gmail.com?subject=${encodeURIComponent('Contato pelo site' + (v.empresa ? ' · ' + v.empresa.trim() : ''))}&body=${encodeURIComponent(msg)}`;
            } else {
                window.open(linkWhats(msg), '_blank', 'noopener');
            }
        });
    });

    // Entrada suave das seções (sem JS, tudo aparece normalmente)
    const surgem = $$('.surge');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const obs = new IntersectionObserver((entradas) => {
            entradas.forEach((e) => {
                if (e.isIntersecting) { e.target.classList.add('visivel'); obs.unobserve(e.target); }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        surgem.forEach((el) => obs.observe(el));
    } else {
        surgem.forEach((el) => el.classList.add('visivel'));
    }
})();
