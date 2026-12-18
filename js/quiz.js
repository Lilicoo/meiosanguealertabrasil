// Quiz dos livros: perguntas de conhecimento sobre Percy Jackson e Heróis do Olimpo.
// A primeira opção de cada pergunta é a certa; a ordem é embaralhada na tela.
const PERGUNTAS = [
  ['Qual é o nome do primeiro livro de Percy Jackson e os Olimpianos?', ['O Ladrão de Raios', 'O Mar de Monstros', 'A Maldição do Titã', 'A Batalha do Labirinto']],
  ['O que Percy é acusado de roubar no primeiro livro?', ['O raio-mestre de Zeus', 'O tridente de Poseidon', 'O Velo de Ouro', 'O caduceu de Hermes']],
  ['Como se chama a espada de Percy?', ['Contracorrente', 'Katoptris', 'Égide', 'Caduceu']],
  ['Quem é o melhor amigo sátiro de Percy?', ['Grover Underwood', 'Gleeson Hedge', 'Tyson', 'Clovis']],
  ['Qual é a forma verdadeira de Quíron?', ['Centauro', 'Sátiro', 'Ciclope', 'Grifo']],
  ['O que os heróis procuram em O Mar de Monstros?', ['O Velo de Ouro', 'O raio-mestre', 'O elmo de Hades', 'A Atena Partenos']],
  ['Quem foi transformada em pinheiro na colina do acampamento?', ['Thalia Grace', 'Annabeth Chase', 'Bianca di Angelo', 'Silena Beauregard']],
  ['Qual titã quer voltar ao poder em Percy Jackson e os Olimpianos?', ['Cronos', 'Atlas', 'Hipérion', 'Prometeu']],
  ['Onde fica o Acampamento Meio-Sangue?', ['Long Island, Nova York', 'São Francisco, Califórnia', 'Chicago, Illinois', 'Seattle, Washington']],
  ['Como se chama o acampamento dos semideuses romanos?', ['Acampamento Júpiter', 'Acampamento Marte', 'Nova Roma Sul', 'Acampamento Vênus']],
  ['Qual é o nome do navio voador de Os Heróis do Olimpo?', ['Argo II', 'Princesa Andrômeda', 'Rainha Ana', 'Festus']],
  ['Quem constrói o navio voador da missão dos sete?', ['Leo Valdez', 'Jason Grace', 'Charles Beckendorf', 'Frank Zhang']],
  ['Qual é o nome do pégaso preto de Percy?', ['Blackjack', 'Arion', 'Guido', 'Porkpie']],
  ['Como se chama a cão infernal de estimação de Percy?', ['Sra. O\'Leary', 'Cérbero', 'Aurum', 'Argentum']],
  ['Quem vira o Oráculo de Delfos no fim de O Último Olimpiano?', ['Rachel Elizabeth Dare', 'Annabeth Chase', 'Hazel Levesque', 'Reyna']],
  ['O que esconde o mundo mágico dos olhos dos mortais?', ['A Névoa', 'O Lete', 'O Labirinto', 'O Estige']],
  ['Depois do banho no rio Estige, onde fica o ponto fraco de Percy?', ['Na parte de baixo das costas', 'No calcanhar', 'No pescoço', 'No ombro esquerdo']],
  ['Na série do Disney+, quem interpreta Percy Jackson?', ['Walker Scobell', 'Logan Lerman', 'Charlie Bushnell', 'Aryan Simhadri']],
];
const TOTAL = 12;

const $ = s => document.querySelector(s);
let rodada = null;

function embaralhar(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function novaRodada() {
  rodada = { itens: embaralhar(PERGUNTAS).slice(0, TOTAL).map(([p, ops]) => ({ p, certa: ops[0], ops: embaralhar(ops) })), i: 0, acertos: 0, respondeu: false };
  desenhar();
}

function desenhar() {
  const box = $('#ql');
  if (!rodada) {
    box.innerHTML = `<div class="cartao entrada"><h2>Você é fã de verdade?</h2><p class="sub">${TOTAL} perguntas sobre os livros e a série. As perguntas mudam a cada rodada.</p><button class="botao grande" id="qlComecar">Começar o quiz</button></div>`;
    $('#qlComecar').onclick = novaRodada;
    return;
  }
  if (rodada.i >= rodada.itens.length) return fim();
  const it = rodada.itens[rodada.i];
  box.innerHTML = `
    <div class="progresso"><div><i style="width:${100 * rodada.i / TOTAL}%"></i></div><span>${String(rodada.i + 1).padStart(2, '0')}/${TOTAL}</span></div>
    <div class="cartao pergunta entrada">
      <h2></h2>
      <div class="opcoes">${it.ops.map((o, k) => `<button type="button" class="opcao" data-k="${k}"><span>${'ABCD'[k]}</span></button>`).join('')}</div>
      <p class="ql-retorno" id="qlRetorno" hidden></p>
      <button class="botao grande" id="qlProxima" hidden>${rodada.i + 1 < TOTAL ? 'Próxima' : 'Ver minha nota'}</button>
    </div>`;
  box.querySelector('h2').textContent = it.p;
  box.querySelectorAll('.opcao').forEach(b => {
    b.append(document.createTextNode(it.ops[+b.dataset.k]));
    b.onclick = () => responder(it, b);
  });
  $('#qlProxima').onclick = () => { rodada.i++; rodada.respondeu = false; desenhar(); window.scrollTo(0, 0); };
}

function responder(it, b) {
  if (rodada.respondeu) return;
  rodada.respondeu = true;
  const certo = it.ops[+b.dataset.k] === it.certa;
  if (certo) rodada.acertos++;
  document.querySelectorAll('#ql .opcao').forEach(x => {
    x.disabled = true;
    if (it.ops[+x.dataset.k] === it.certa) x.classList.add('certa');
  });
  if (!certo) b.classList.add('errada');
  const r = $('#qlRetorno');
  r.hidden = false;
  r.textContent = certo ? 'Acertou!' : 'Errou. A resposta certa é: ' + it.certa + '.';
  $('#qlProxima').hidden = false;
}

function titulo(n) {
  if (n === TOTAL) return ['Semideus lendário', 'Nem Quíron sabe tanto. Você leu e releu tudo.'];
  if (n >= 9) return ['Conselheiro de chalé', 'Você conhece a história por dentro. Poucos detalhes escapam.'];
  if (n >= 6) return ['Campista veterano', 'Base forte. Uma releitura e você chega no topo.'];
  if (n >= 3) return ['Recém-chegado', 'Você conhece o começo. Tem muita aventura esperando.'];
  return ['Mortal na Névoa', 'A Névoa ainda está forte em você. Hora de abrir o primeiro livro.'];
}

function fim() {
  const n = rodada.acertos, [t, frase] = titulo(n);
  const box = $('#ql');
  box.innerHTML = `<div class="cartao entrada ql-fim"><small>Sua nota</small><div class="ql-nota"><b>${n}</b><span>de ${TOTAL}</span></div><h2>${t}</h2><p class="sub">${frase}</p>
    <div class="res-botoes"><button class="botao" id="qlDenovo">Jogar de novo</button><button class="botao claro" id="qlCompartilhar">Compartilhar</button><a class="botao claro largo" href="#teste">Fazer o teste do parente divino</a></div></div>`;
  $('#qlDenovo').onclick = novaRodada;
  const texto = `Fiz ${n} de ${TOTAL} no quiz dos livros da Meio-Sangue Alerta Brasil: ${t}. Duvido você fazer mais:`;
  const url = location.origin + location.pathname + '#quizlivros';
  $('#qlCompartilhar').onclick = async () => {
    try { if (navigator.share) { await navigator.share({ text: texto, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(texto + ' ' + url); $('#qlCompartilhar').textContent = 'Copiado!'; } catch {}
  };
}

function aoMudar() { if (location.hash === '#quizlivros' && !rodada) desenhar(); }
addEventListener('hashchange', aoMudar);
aoMudar();
