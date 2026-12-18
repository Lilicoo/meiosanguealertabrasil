// Teste do poder: qual habilidade de semideus combina com você.
// Cada opção dá 2 pontos a um poder e 1 a outro. A nota de cada poder é dividida
// pelo máximo que ele poderia ter feito, para nenhum poder sair na frente por aparecer mais.
export const PODERES = {
  agua: { nome: 'Controle da água', quem: 'Percy Jackson, filho de Poseidon', cor: '#2de2c4', texto: 'Você se adapta como a água: calmo na superfície e forte quando precisa. Cura e recarrega perto do que te faz bem, e quase ninguém vê o tamanho da força que você guarda.' },
  sombras: { nome: 'Viagem pelas sombras', quem: 'Nico di Angelo, filho de Hades', cor: '#8f6bff', texto: 'Você enxerga o que os outros evitam olhar. Entra e sai dos lugares sem chamar atenção e sempre sabe onde fica a saída mais escura.' },
  fogo: { nome: 'Controle do fogo', quem: 'Leo Valdez, filho de Hefesto', cor: '#ff6f2c', texto: 'Sua cabeça não para. Você improvisa, conserta e inventa, e quando a coisa esquenta é você quem segura a chama sem se queimar.' },
  charme: { nome: 'Charme na voz', quem: 'Piper McLean, filha de Afrodite', cor: '#ff5fa2', texto: 'Suas palavras mudam o clima de qualquer conversa. Você sabe o que dizer, quando dizer e como fazer o outro querer ouvir.' },
  cura: { nome: 'Cura', quem: 'Will Solace, filho de Apolo', cor: '#ffc93d', texto: 'Você é o porto seguro do grupo. Percebe quem está mal antes de todo mundo e transforma presença em remédio.' },
  metamorfose: { nome: 'Mudar de forma', quem: 'Frank Zhang, filho de Marte', cor: '#c6e46a', texto: 'Você não cabe numa forma só. Muda de estratégia, de jeito e de papel sem perder quem você é por dentro.' },
  nevoa: { nome: 'Manipular a Névoa', quem: 'Hazel Levesque, filha de Plutão', cor: '#b8c7dd', texto: 'Você entende que a realidade depende de quem olha. Cria ilusões, desvia atenções e faz os outros verem exatamente o que você quer.' },
  raios: { nome: 'Raios e voo', quem: 'Jason Grace, filho de Júpiter', cor: '#7cc8ff', texto: 'Você nasceu para o alto. Decide rápido, lidera de frente e carrega uma energia que todo mundo sente quando você entra.' },
};

export const PERGUNTAS = [
  ['Num perigo de repente, seu primeiro instinto é...', [
    ['Me jogar para frente com tudo.', 'raios:2 fogo:1'],
    ['Sumir de vista antes que me notem.', 'sombras:2 nevoa:1'],
    ['Convencer o inimigo de que nem vale a pena.', 'charme:2 nevoa:1'],
    ['Ver quem está ferido primeiro.', 'cura:2 agua:1']]],
  ['Que lugar te recarrega?', [
    ['A beira do mar ou de um rio.', 'agua:2 cura:1'],
    ['Uma oficina bagunçada.', 'fogo:2 metamorfose:1'],
    ['Um telhado alto, com vento.', 'raios:2 charme:1'],
    ['Um porão silencioso.', 'sombras:2 nevoa:1']]],
  ['O que você faz melhor sob pressão?', [
    ['Improvisar com o que tiver na mão.', 'fogo:2 nevoa:1'],
    ['Mudar de plano no meio do caminho.', 'metamorfose:2 agua:1'],
    ['Manter todo mundo calmo.', 'cura:2 charme:1'],
    ['Enganar quem está me observando.', 'nevoa:2 sombras:1']]],
  ['Qual elogio você mais ouve?', [
    ['"Você convence qualquer um."', 'charme:2 raios:1'],
    ['"Você é imprevisível."', 'metamorfose:2 fogo:1'],
    ['"Você me faz sentir melhor."', 'cura:2 agua:1'],
    ['"Você é difícil de ler."', 'sombras:2 nevoa:1']]],
  ['Que animal combina com você?', [
    ['Golfinho.', 'agua:2 cura:1'],
    ['Águia.', 'raios:2 metamorfose:1'],
    ['Urso.', 'metamorfose:2 raios:1'],
    ['Gato preto.', 'nevoa:2 sombras:1']]],
  ['Qual tarefa do acampamento você pega sem pensar?', [
    ['Enfermaria.', 'cura:2 charme:1'],
    ['Forjas.', 'fogo:2 raios:1'],
    ['Patrulha noturna.', 'sombras:2 metamorfose:1'],
    ['Negociar com os outros chalés.', 'charme:2 nevoa:1']]],
  ['O que te dá mais medo?', [
    ['Ficar preso num lugar fechado.', 'raios:2 agua:1'],
    ['Ser esquecido.', 'sombras:2 agua:1'],
    ['Não conseguir salvar alguém.', 'cura:2 fogo:1'],
    ['Ser exatamente quem esperam que eu seja.', 'metamorfose:2 nevoa:1']]],
  ['Como você responde a uma pegadinha?', [
    ['Com uma maior, e ninguém descobre de onde veio.', 'nevoa:2 metamorfose:1'],
    ['Com um balde de água fria.', 'agua:2 raios:1'],
    ['Conversando até a pessoa pedir desculpa.', 'charme:2 cura:1'],
    ['Com alguma coisa que solta fumaça.', 'fogo:2 sombras:1']]],
  ['Qual é o seu estilo de luta?', [
    ['Rápido e vindo de cima.', 'raios:2 agua:1'],
    ['Pesado e adaptável.', 'metamorfose:2 fogo:1'],
    ['Fluido, usando o ambiente.', 'agua:2 nevoa:1'],
    ['Saindo do escuro, pelas costas.', 'sombras:2 metamorfose:1']]],
  ['O que você mais queria conseguir fazer?', [
    ['Fazer qualquer coisa funcionar.', 'fogo:2 cura:1'],
    ['Ser outra pessoa por um dia.', 'metamorfose:2 charme:1'],
    ['Fazer os outros verem o que eu quero.', 'nevoa:2 cura:1'],
    ['Que todo mundo me escutasse.', 'charme:2 raios:1']]],
];

function pesos(str) { const o = {}; for (const p of str.split(' ')) { const [k, w] = p.split(':'); o[k] = +w; } return o; }
const OPS = PERGUNTAS.map(([, ops]) => ops.map(([, w]) => pesos(w)));
const MAX = OPS.map(ops => { const m = {}; for (const o of ops) for (const k in o) m[k] = Math.max(m[k] || 0, o[k]); return m; });

export function calcularPoder(resp) {
  const b = {}, mx = {};
  for (const k in PODERES) { b[k] = 0; mx[k] = 0; }
  resp.forEach((r, i) => {
    if (r == null) return;
    const g = OPS[i][r];
    for (const k in g) b[k] += g[k];
    for (const k in PODERES) mx[k] += MAX[i][k] || 0;
  });
  return Object.keys(PODERES).map(k => ({ k, nota: b[k] / (mx[k] + 4), pct: mx[k] ? Math.round(100 * b[k] / mx[k]) : 0 }))
    .sort((x, y) => y.nota - x.nota);
}

/* ---------- tela ---------- */
if (typeof document !== 'undefined') {
  const $ = s => document.querySelector(s);
  let st = null;

  const desenhar = () => {
    const box = $('#pd');
    if (!st) {
      box.innerHTML = `<div class="cartao entrada"><h2>Qual poder de semideus é o seu?</h2><p class="sub">${PERGUNTAS.length} perguntas rápidas. O resultado mostra o poder e quem tem ele nos livros.</p><button class="botao grande" id="pdComecar">Começar</button></div>`;
      $('#pdComecar').onclick = () => { st = { i: 0, r: [] }; desenhar(); };
      return;
    }
    if (st.i >= PERGUNTAS.length) return fim();
    const [p, ops] = PERGUNTAS[st.i];
    box.innerHTML = `
      <div class="progresso"><div><i style="width:${100 * st.i / PERGUNTAS.length}%"></i></div><span>${String(st.i + 1).padStart(2, '0')}/${PERGUNTAS.length}</span></div>
      <div class="cartao pergunta entrada"><h2></h2><div class="opcoes">${ops.map((o, k) => `<button type="button" class="opcao" data-k="${k}"><span>${'ABCD'[k]}</span></button>`).join('')}</div></div>
      <div class="acoes"><button class="linkbotao" id="pdVoltar"${st.i ? '' : ' style="visibility:hidden"'}>Voltar</button></div>`;
    box.querySelector('h2').textContent = p;
    box.querySelectorAll('.opcao').forEach(b => {
      b.append(document.createTextNode(ops[+b.dataset.k][0]));
      b.onclick = () => { st.r[st.i] = +b.dataset.k; st.i++; desenhar(); window.scrollTo(0, 0); };
    });
    $('#pdVoltar').onclick = () => { st.i = Math.max(0, st.i - 1); desenhar(); };
  };

  const fim = () => {
    const lista = calcularPoder(st.r), top = PODERES[lista[0].k], seg = PODERES[lista[1].k];
    const box = $('#pd');
    box.innerHTML = `<article class="cartao entrada pd-res" style="--x1:${top.cor}">
      <small>Seu poder de semideus</small><h2>${top.nome}</h2>
      <p class="pd-quem">Como ${top.quem}</p>
      <p>${top.texto}</p>
      <p class="pd-seg">Seu segundo poder: <b>${seg.nome}</b></p>
      <div class="res-botoes"><button class="botao" id="pdDenovo">Refazer</button><button class="botao claro" id="pdComp">Compartilhar</button><a class="botao claro largo" href="#teste">Fazer o teste do parente divino</a></div>
    </article>`;
    $('#pdDenovo').onclick = () => { st = { i: 0, r: [] }; desenhar(); };
    const texto = `Meu poder de semideus é ${top.nome}, como ${top.quem}. Descubra o seu na Meio-Sangue Alerta Brasil:`;
    const url = location.origin + location.pathname + '#poder';
    $('#pdComp').onclick = async () => {
      try { if (navigator.share) { await navigator.share({ text: texto, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
      try { await navigator.clipboard.writeText(texto + ' ' + url); $('#pdComp').textContent = 'Copiado!'; } catch {}
    };
  };

  const aoMudar = () => { if (location.hash === '#poder' && !st) desenhar(); };
  addEventListener('hashchange', aoMudar);
  aoMudar();
}
