/* Diagnóstico de digitalização. Tudo roda no navegador; os dados (perguntas, pesos e textos)
   vêm do JSON #diag-dados, gerado no build a partir de src/pages/diagnostico.mjs.
   As premissas do cálculo estão explicadas na própria página. */
(() => {
    const form = document.getElementById('diag');
    const dadosEl = document.getElementById('diag-dados');
    if (!form || !dadosEl) return;

    const D = JSON.parse(dadosEl.textContent);
    const WHATS = '5547920069763';
    const track = (e, p) => window.ncTrack && window.ncTrack(e, p);
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const passos = [...form.querySelectorAll('.diag-pergunta')];
    const barra = document.getElementById('diag-barra');
    const passoTxt = document.getElementById('diag-passo');
    const voltar = document.getElementById('diag-voltar');
    const avancar = document.getElementById('diag-avancar');
    const resultado = document.getElementById('diag-resultado');
    let atual = 0;
    let comecou = false;

    form.classList.add('passo-a-passo');

    const mostrar = (i, focar = true) => {
        atual = i;
        passos.forEach((p, n) => p.classList.toggle('ativa', n === i));
        voltar.hidden = i === 0;
        avancar.textContent = i === passos.length - 1 ? 'Ver meu diagnóstico' : 'Próxima pergunta';
        passoTxt.textContent = `Pergunta ${i + 1} de ${passos.length}`;
        barra.style.width = ((i + 1) / passos.length) * 100 + '%';
        if (focar) passos[i].querySelector('legend').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        if (focar) passos[i].querySelector('input').focus({ preventScroll: true });
    };

    const valores = (id) => [...form.querySelectorAll(`[name="${id}"]:checked`)].map((i) => i.value);
    const respondida = (p) => valores(p.dataset.pergunta).length > 0;

    form.addEventListener('change', (e) => {
        if (!comecou) { comecou = true; track('diagnostic_start', {}); }
        const fs = e.target.closest('.diag-pergunta');
        fs.querySelector('.diag-erro').hidden = true;
        const max = +fs.dataset.max;
        if (max) {
            const caixas = [...fs.querySelectorAll('input')];
            const marcadas = caixas.filter((c) => c.checked).length;
            caixas.forEach((c) => { if (!c.checked) c.disabled = marcadas >= max; });
        }
    });

    voltar.addEventListener('click', () => mostrar(Math.max(0, atual - 1)));

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const p = passos[atual];
        if (!respondida(p)) {
            const erro = p.querySelector('.diag-erro');
            erro.hidden = false;
            p.querySelector('input').focus();
            return;
        }
        if (atual < passos.length - 1) mostrar(atual + 1);
        else calcular();
    });

    const opcao = (id, v) => D.perguntas.find((q) => q.id === id).opcoes.find((o) => o.v === v);
    const rotulo = (id, v) => opcao(id, v)?.t || v;

    function calcular() {
        const r = {
            segmento: valores('segmento')[0],
            equipe: valores('equipe')[0],
            controle: valores('controle'),
            horas: valores('horas')[0],
            dificuldades: valores('dificuldades'),
            prioridade: valores('prioridade')[0],
        };

        // Pontuação (premissas descritas na página)
        const ptsControle = Math.round((r.controle.reduce((s, v) => s + opcao('controle', v).p, 0) / r.controle.length) * 10);
        const ptsHoras = opcao('horas', r.horas).p;
        const ptsDif = Math.max(0, 30 - r.dificuldades.length * 6);
        const nota = Math.min(100, ptsControle + ptsHoras + ptsDif);
        const nivel = [...D.niveis].reverse().find((n) => nota >= n.min);

        // Horas potencialmente economizadas: 30% a 50% do ponto médio informado
        const h = opcao('horas', r.horas).h;
        const economia = h ? { semMin: Math.round(h * 0.3), semMax: Math.round(h * 0.5), mesMin: Math.round(h * 0.3 * 4.3), mesMax: Math.round(h * 0.5 * 4.3) } : null;

        // Oportunidades: das dificuldades marcadas; sem nenhuma, das ferramentas de controle
        let ops = r.dificuldades.map((d) => D.oportunidades[d]).filter(Boolean);
        if (!ops.length) {
            if (r.controle.includes('varios')) ops.push(D.oportunidades.digitacao);
            if (r.controle.some((c) => ['papel', 'whatsapp', 'planilhas'].includes(c))) ops.push(D.oportunidades.pedidos);
            if (!ops.length) ops.push(D.oportunidades.numeros);
        }
        ops = ops.filter((o, i, arr) => arr.findIndex((x) => x.t === o.t) === i).slice(0, 4);

        const sug = D.sugestoes[r.prioridade];
        const segPagina = D.segmentos[r.segmento] ? `/solucoes/${r.segmento}` : null;

        const resumo = [
            `Fiz o diagnóstico de digitalização no site da NativaCode.`,
            `Segmento: ${rotulo('segmento', r.segmento)} · Equipe: ${rotulo('equipe', r.equipe)} pessoas`,
            `Nível de maturidade: ${nivel.nome} (${nota}/100)`,
            `Tarefas manuais: ${rotulo('horas', r.horas)} por semana`,
            r.dificuldades.length ? `Dificuldades: ${r.dificuldades.map((d) => rotulo('dificuldades', d)).join('; ')}` : '',
            `Quero automatizar primeiro: ${rotulo('prioridade', r.prioridade)}`,
        ].filter(Boolean).join('\n');
        const msgNativa = `Olá! ${resumo}\nGostaria de agendar a consultoria gratuita.`;
        const msgCompartilhar = `${resumo}\nFaça o seu: https://nativacode.com.br/diagnostico`;

        resultado.innerHTML = `
            <div class="res-topo">
                <span class="mono">Seu diagnóstico</span>
                <h2 id="res-titulo">Maturidade digital: <span class="destaque">${esc(nivel.nome)}</span></h2>
                <div class="res-medidor" role="img" aria-label="Pontuação ${nota} de 100">
                    <div class="res-medidor-barra"><span style="width:${nota}%"></span></div>
                    <span class="res-nota">${nota}<small>/100</small></span>
                </div>
                <p>${esc(nivel.d)}</p>
            </div>
            <div class="res-grade">
                <div class="res-bloco">
                    <h3>Principais oportunidades</h3>
                    <ul class="res-lista">${ops.map((o) => `<li><b>${esc(o.t)}</b><span>${esc(o.d)}</span>${o.servico ? `<a href="/${o.servico}">${esc(D.servicos[o.servico])}</a>` : ''}</li>`).join('')}</ul>
                </div>
                <div class="res-bloco">
                    <h3>Por onde começar</h3>
                    <p class="res-sugestao">${esc(sug.t)}.</p>
                    ${sug.servico ? `<a class="link-seta" href="/${sug.servico}">${esc(D.servicos[sug.servico])}</a>` : ''}
                    ${segPagina ? `<a class="link-seta" href="${segPagina}">Soluções para ${esc(D.segmentos[r.segmento].toLowerCase())}</a>` : ''}
                    ${economia ? `
                    <div class="res-horas">
                        <span class="mono">Tempo que pode voltar para a equipe</span>
                        <b>${economia.semMin} a ${economia.semMax} horas por semana</b>
                        <span>Cerca de ${economia.mesMin} a ${economia.mesMax} horas por mês. Estimativa com premissas descritas abaixo, não uma promessa de resultado.</span>
                    </div>` : `
                    <div class="res-horas">
                        <span class="mono">Tempo que pode voltar para a equipe</span>
                        <span>Sem a estimativa de horas manuais, não calculamos a economia. Na reunião inicial a gente mede isso com você.</span>
                    </div>`}
                </div>
            </div>
            <div class="res-cta">
                <div>
                    <h3>Consultoria gratuita sobre este diagnóstico</h3>
                    <p>Leve o resultado para uma reunião sem custo e sem compromisso. Você conversa com quem desenvolve e sai com o caminho para resolver.</p>
                </div>
                <div class="res-botoes">
                    <a class="btn btn-ciano" href="https://wa.me/${WHATS}?text=${encodeURIComponent(msgNativa)}" target="_blank" rel="noopener" data-origem="diagnostico-resultado">Enviar diagnóstico e agendar</a>
                    <a class="btn btn-secundario" href="https://wa.me/?text=${encodeURIComponent(msgCompartilhar)}" target="_blank" rel="noopener" data-origem="diagnostico-compartilhar">Compartilhar com um sócio</a>
                    <button type="button" class="link-botao" id="diag-refazer">Refazer o diagnóstico</button>
                </div>
            </div>`;

        form.hidden = true;
        resultado.hidden = false;
        resultado.focus();
        resultado.scrollIntoView({ behavior: 'smooth', block: 'start' });
        track('diagnostic_complete', { nivel: nivel.nome, nota, segmento: r.segmento, equipe: r.equipe, prioridade: r.prioridade });

        document.getElementById('diag-refazer').addEventListener('click', () => {
            form.reset();
            form.querySelectorAll('input').forEach((i) => { i.disabled = false; });
            resultado.hidden = true;
            form.hidden = false;
            mostrar(0);
        });
    }

    mostrar(0, false);
})();
