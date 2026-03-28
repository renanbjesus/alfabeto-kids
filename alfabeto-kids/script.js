const letras = [
    { letra: 'A', tipo: 'vogal' }, { letra: 'B', tipo: 'consoante' },
    { letra: 'C', tipo: 'consoante' }, { letra: 'D', tipo: 'consoante' },
    { letra: 'E', tipo: 'vogal' }, { letra: 'F', tipo: 'consoante' },
    { letra: 'G', tipo: 'consoante' }, { letra: 'H', tipo: 'consoante' },
    { letra: 'I', tipo: 'vogal' }, { letra: 'J', tipo: 'consoante' },
    { letra: 'K', tipo: 'consoante' }, { letra: 'L', tipo: 'consoante' },
    { letra: 'M', tipo: 'consoante' }, { letra: 'N', tipo: 'consoante' },
    { letra: 'O', tipo: 'vogal' }, { letra: 'P', tipo: 'consoante' },
    { letra: 'Q', tipo: 'consoante' }, { letra: 'R', tipo: 'consoante' },
    { letra: 'S', tipo: 'consoante' }, { letra: 'T', tipo: 'consoante' },
    { letra: 'U', tipo: 'vogal' }, { letra: 'V', tipo: 'consoante' },
    { letra: 'W', tipo: 'consoante' }, { letra: 'X', tipo: 'consoante' },
    { letra: 'Y', tipo: 'consoante' }, { letra: 'Z', tipo: 'consoante' }
];

const vogais = ['A', 'E', 'I', 'O', 'U'];
const consoantesSimples = ['B', 'C', 'D', 'F', 'G', 'J', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'V', 'Z'];

let estrelas = 0;

// Elementos da DOM
const mainContent = document.getElementById('main-content');
const starsCounter = document.querySelector('.stars-counter span');

// Utilitários de Áudio (usando SpeechSynthesis para fala)
function falarTexto(texto, forceAcento = false) {
    let textoFonetico = texto.toLowerCase();

    // Tratamento de Letras isoladas para pronúncia correta no pt-br
    if (textoFonetico === 'e') textoFonetico = 'é';
    if (textoFonetico === 'o') textoFonetico = 'ó';
    if (textoFonetico === 'y') textoFonetico = 'ípsilon';
    if (textoFonetico === 'w') textoFonetico = 'dáblio';

    // Regra especial apenas quando precisamos forçar a sílaba a soar junta (como bá, bé)
    // Isso previne que a voz em português soletre B-A ou leia com som anasalado inapropriado.
    if (forceAcento && textoFonetico.length === 2) {
        let nTexto = textoFonetico.toUpperCase();
        if (consoantesSimples.includes(nTexto[0]) && vogais.includes(nTexto[1])) {
            const c = nTexto[0].toLowerCase();
            const v = nTexto[1];
            if (v === 'A') textoFonetico = c + 'á';
            if (v === 'E') textoFonetico = c + 'é';
            if (v === 'I') textoFonetico = c + 'í';
            if (v === 'O') textoFonetico = c + 'ó';
            if (v === 'U') textoFonetico = c + 'ú';
        }
    }

    const utterThis = new SpeechSynthesisUtterance(textoFonetico);
    utterThis.lang = 'pt-BR';
    utterThis.rate = 0.85;
    window.speechSynthesis.speak(utterThis);
}

function addEstrela() {
    estrelas++;
    starsCounter.textContent = estrelas;
    const counterEl = document.querySelector('.stars-counter');
    counterEl.classList.remove('animate-pop');
    void counterEl.offsetWidth; // Trigger reflow
    counterEl.classList.add('animate-pop');
}

// Telas do App
function renderDashboard() {
    mainContent.innerHTML = `
        <div class="dashboard-grid">
            <div class="module-card alfabeto" id="btn-modulo-alfabeto">
                <div class="module-icon">🔤</div>
                <h2 class="module-title">Alfabeto</h2>
                <p class="module-desc">Conheça as letras, vogais e consoantes!</p>
            </div>
            
            <div class="module-card silabas" id="btn-modulo-silabas">
                <div class="module-icon">🧩</div>
                <h2 class="module-title">Sílabas</h2>
                <p class="module-desc">Junte as letras e forme sons mágicos!</p>
            </div>
            
            <div class="module-card" style="border-color: #FF6B6B" id="btn-modulo-minijogos">
                <div class="module-icon">🎮</div>
                <h2 class="module-title">Mini-Jogos</h2>
                <p class="module-desc">Teste o que você aprendeu com desafios!</p>
            </div>

            <div class="module-card matematica" style="border-color: #AF7AC5" id="btn-modulo-matematica">
                <div class="module-icon">🔢</div>
                <h2 class="module-title">Matemática</h2>
                <p class="module-desc">Aprenda a contar do 1 ao 1000!</p>
            </div>
        </div>
    `;

    document.getElementById('btn-modulo-alfabeto').addEventListener('click', () => {
        renderMAlfabeto('todos');
    });

    document.getElementById('btn-modulo-silabas').addEventListener('click', () => {
        renderMSilabas();
    });

    document.getElementById('btn-modulo-minijogos').addEventListener('click', () => {
        renderMiniJogos();
    });

    document.getElementById('btn-modulo-matematica').addEventListener('click', () => {
        renderMMatematica();
    });
}

function renderMAlfabeto(filtro = 'todos') {
    const headerHtml = `
        <button class="back-btn" id="btn-voltar">⬅️ Voltar</button>
        <h2 style="text-align: center; margin-bottom: 1rem; font-size: 2.5rem;">Conhecendo o Alfabeto</h2>
        
        <div class="filter-controls">
            <button class="filter-btn ${filtro === 'todos' ? 'active' : ''}" data-filter="todos">Todas</button>
            <button class="filter-btn ${filtro === 'vogais' ? 'active' : ''}" data-filter="vogais">Vogais</button>
            <button class="filter-btn ${filtro === 'consoantes' ? 'active' : ''}" data-filter="consoantes">Consoantes</button>
        </div>
    `;

    const letrasFiltradas = letras.filter(l => {
        if (filtro === 'vogais') return l.tipo === 'vogal';
        if (filtro === 'consoantes') return l.tipo === 'consoante';
        return true;
    });

    const bodyHtml = `
        <div class="letters-grid">
            ${letrasFiltradas.map(l => `
                <div class="letter-block ${l.tipo}" data-letter="${l.letra}">
                    ${l.letra}
                </div>
            `).join('')}
        </div>
    `;

    mainContent.innerHTML = headerHtml + bodyHtml;

    // Eventos
    document.getElementById('btn-voltar').addEventListener('click', renderDashboard);

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            renderMAlfabeto(e.target.dataset.filter);
        });
    });

    document.querySelectorAll('.letter-block').forEach(block => {
        block.addEventListener('click', (e) => {
            const letter = e.target.dataset.letter;
            falarTexto(letter);
            e.target.classList.remove('animate-pop');
            void e.target.offsetWidth;
            e.target.classList.add('animate-pop');

            // Recompensa simples a cada 5 letras clicadas aleatoriamente
            if (Math.random() > 0.7) addEstrela();
        });
    });
}

function renderMSilabas() {
    let consoanteAtual = consoantesSimples[0];
    let silabaFormada = '';
    let modoLeitura = 'junto'; // pode ser: 'junto', 'separado', 'ambos'

    const renderView = () => {
        mainContent.innerHTML = `
            <button class="back-btn" id="btn-voltar">⬅️ Voltar</button>
            <h2 style="text-align: center; margin-bottom: 2rem; font-size: 2.5rem;">Formando Sílabas</h2>
            
            <div style="display: flex; justify-content: center; flex-wrap: wrap; gap: 1rem; margin-bottom: 2rem;">
                <label style="cursor: pointer; display: flex; align-items: center; gap: 0.5rem; font-size: 1.1rem; background: var(--card-bg); padding: 0.5rem 1rem; border-radius: 50px; border: 2px solid ${modoLeitura === 'junto' ? 'var(--primary)' : 'transparent'};">
                    <input type="radio" name="modoLeitura" value="junto" ${modoLeitura === 'junto' ? 'checked' : ''} id="radio-junto">
                    Leitura Junta (BA)
                </label>
                <label style="cursor: pointer; display: flex; align-items: center; gap: 0.5rem; font-size: 1.1rem; background: var(--card-bg); padding: 0.5rem 1rem; border-radius: 50px; border: 2px solid ${modoLeitura === 'separado' ? 'var(--primary)' : 'transparent'};">
                    <input type="radio" name="modoLeitura" value="separado" ${modoLeitura === 'separado' ? 'checked' : ''} id="radio-separado">
                    Separada (B... A)
                </label>
                <label style="cursor: pointer; display: flex; align-items: center; gap: 0.5rem; font-size: 1.1rem; background: var(--card-bg); padding: 0.5rem 1rem; border-radius: 50px; border: 2px solid ${modoLeitura === 'ambos' ? 'var(--primary)' : 'transparent'};">
                    <input type="radio" name="modoLeitura" value="ambos" ${modoLeitura === 'ambos' ? 'checked' : ''} id="radio-ambos">
                    Mista (B... A... BA!)
                </label>
            </div>

            <div style="text-align: center; margin-bottom: 2rem;">
                <p style="font-size: 1.2rem; margin-bottom: 1rem;">Escolha uma consoante:</p>
                <div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-bottom: 2rem;">
                    ${consoantesSimples.slice(0, 10).map(c => `
                        <button class="filter-btn ${c === consoanteAtual ? 'active' : ''} sel-consol" data-c="${c}">${c}</button>
                    `).join('')}
                </div>
            </div>

            <div class="silabas-container">
                <div class="math-row">
                    <div class="letter-block consoante animate-pop">${consoanteAtual}</div>
                    <div>+</div>
                    <div class="vogais-list">
                        ${vogais.map(v => `
                            <div class="letter-block vogal sel-vogal" data-v="${v}">${v}</div>
                        `).join('')}
                    </div>
                </div>
                
                ${silabaFormada ? `
                    <div style="margin-top: 2rem; display: flex; align-items: center; gap: 1rem;">
                        <span style="font-size: 3rem; font-weight: bold;">=</span>
                        <div class="result-block">${silabaFormada}</div>
                    </div>
                ` : ''}
            </div>
        `;

        // Eventos
        document.getElementById('btn-voltar').addEventListener('click', renderDashboard);

        document.getElementById('radio-junto').addEventListener('change', () => {
            modoLeitura = 'junto';
            renderView();
        });

        document.getElementById('radio-separado').addEventListener('change', () => {
            modoLeitura = 'separado';
            renderView();
        });

        document.getElementById('radio-ambos').addEventListener('change', () => {
            modoLeitura = 'ambos';
            renderView();
        });

        document.querySelectorAll('.sel-consol').forEach(btn => {
            btn.addEventListener('click', (e) => {
                consoanteAtual = e.target.dataset.c;
                silabaFormada = '';
                falarTexto(consoanteAtual);
                renderView();
            });
        });

        document.querySelectorAll('.sel-vogal').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const vogal = e.target.dataset.v;
                silabaFormada = consoanteAtual + vogal;

                if (modoLeitura === 'separado') {
                    falarTexto(consoanteAtual);
                    setTimeout(() => falarTexto(vogal), 700);
                } else if (modoLeitura === 'ambos') {
                    falarTexto(consoanteAtual);
                    setTimeout(() => falarTexto(vogal), 700);
                    setTimeout(() => falarTexto(silabaFormada, true), 1600);
                } else {
                    falarTexto(silabaFormada, true);
                }

                addEstrela();
                renderView();
            });
        });
    };

    renderView();
}

// Mini-Jogos Módulo
function renderMiniJogos(nivel = null) {
    if (!nivel) {
        // Tela de Seleção de Nível
        mainContent.innerHTML = `
            <button class="back-btn" id="btn-voltar-mini">⬅️ Voltar</button>
            <h2 style="text-align: center; margin-bottom: 2rem; font-size: 2.5rem;">Escolha a Dificuldade</h2>
            
            <div class="dashboard-grid" style="max-width: 800px; margin: 0 auto;">
                <div class="module-card" style="border-color: #4ECDC4" data-nivel="facil">
                    <div class="module-icon">⭐</div>
                    <h2 class="module-title">Fácil</h2>
                    <p class="module-desc">Descubra a letra Inicial</p>
                </div>
                
                <div class="module-card" style="border-color: #FFE66D" data-nivel="medio">
                    <div class="module-icon">⭐⭐</div>
                    <h2 class="module-title">Médio</h2>
                    <p class="module-desc">Descubra Vogais no Meio</p>
                </div>

                <div class="module-card" style="border-color: #FF6B6B" data-nivel="dificil">
                    <div class="module-icon">⭐⭐⭐</div>
                    <h2 class="module-title">Difícil</h2>
                    <p class="module-desc">Palavras Maiores e Consoantes</p>
                </div>

                <div class="module-card" style="border-color: #9B59B6" data-nivel="monta">
                    <div class="module-icon">🧩</div>
                    <h2 class="module-title">Monta-Monta</h2>
                    <p class="module-desc">Monte a palavra inteira!</p>
                </div>

                <div class="module-card animate-pop" style="border-color: #FF9F43; background: linear-gradient(135deg, #FF9F43, #FFC371); color: white;" data-nivel="hero">
                    <div class="module-icon">🎸</div>
                    <h2 class="module-title" style="color: white; text-shadow: 1px 1px 2px rgba(0,0,0,0.2);">Alfabeto Hero</h2>
                    <p class="module-desc" style="color: rgba(255,255,255,0.9);">Digite as letras antes que caiam!</p>
                </div>
            </div>
        `;

        document.getElementById('btn-voltar-mini').addEventListener('click', renderDashboard);
        document.querySelectorAll('.module-card[data-nivel]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const nivelEscolhido = e.currentTarget.dataset.nivel;
                renderMiniJogos(nivelEscolhido);
            });
        });
        return;
    }

    const dicPalavras = {
        facil: [
            { nome: 'GATO', emoji: '🐱', letraOculta: 'G', indexOculto: 0, dicaAudio: 'letra inicial de Gato' },
            { nome: 'BOLA', emoji: '⚽', letraOculta: 'B', indexOculto: 0, dicaAudio: 'letra inicial de Bola' },
            { nome: 'MAÇÃ', emoji: '🍎', letraOculta: 'M', indexOculto: 0, dicaAudio: 'letra inicial de Maçã' },
            { nome: 'CASA', emoji: '🏠', letraOculta: 'C', indexOculto: 0, dicaAudio: 'letra inicial de Casa' },
            { nome: 'SAPO', emoji: '🐸', letraOculta: 'S', indexOculto: 0, dicaAudio: 'letra inicial de Sapo' },
            { nome: 'VACA', emoji: '🐄', letraOculta: 'V', indexOculto: 0, dicaAudio: 'letra inicial de Vaca' },
            { nome: 'RATO', emoji: '🐭', letraOculta: 'R', indexOculto: 0, dicaAudio: 'letra inicial de Rato' },
            { nome: 'PIPA', emoji: '🪁', letraOculta: 'P', indexOculto: 0, dicaAudio: 'letra inicial de Pipa' },
            { nome: 'MALA', emoji: '🧳', letraOculta: 'M', indexOculto: 0, dicaAudio: 'letra inicial de Mala' }
        ],
        medio: [
            { nome: 'BOLO', emoji: '🎂', letraOculta: 'O', indexOculto: 1, dicaAudio: 'vogal que falta em Bôlo' },
            { nome: 'UVA', emoji: '🍇', letraOculta: 'A', indexOculto: 2, dicaAudio: 'letra final de Uva' },
            { nome: 'LEÃO', emoji: '🦁', letraOculta: 'E', indexOculto: 1, dicaAudio: 'que letra vem depois do L em Leão' },
            { nome: 'PATO', emoji: '🦆', letraOculta: 'O', indexOculto: 3, dicaAudio: 'letra final de Pato' },
            { nome: 'MESA', emoji: '🪑', letraOculta: 'E', indexOculto: 1, dicaAudio: 'vogal que falta no começo de Mesa' },
            { nome: 'FOGO', emoji: '🔥', letraOculta: 'O', indexOculto: 3, dicaAudio: 'letra final de Fogo' },
            { nome: 'DADO', emoji: '🎲', letraOculta: 'O', indexOculto: 3, dicaAudio: 'letra final de Dado' },
            { nome: 'LUZ', emoji: '💡', letraOculta: 'U', indexOculto: 1, dicaAudio: 'vogal do meio de Luz' }
        ],
        dificil: [
            { nome: 'FOGUETE', emoji: '🚀', letraOculta: 'T', indexOculto: 5, dicaAudio: 'consoante que falta em Foguete' },
            { nome: 'BORBOLETA', emoji: '🦋', letraOculta: 'R', indexOculto: 2, dicaAudio: 'consoante que falta em Borboleta' },
            { nome: 'CACHORRO', emoji: '🐶', letraOculta: 'R', indexOculto: 6, dicaAudio: 'consoante que falta em Cachorro' },
            { nome: 'ELEFANTE', emoji: '🐘', letraOculta: 'F', indexOculto: 3, dicaAudio: 'que letra faz o som de fá em Elefante' },
            { nome: 'GIRASSOL', emoji: '🌻', letraOculta: 'S', indexOculto: 4, dicaAudio: 'consoante que falta em Girassol' },
            { nome: 'PINGUIM', emoji: '🐧', letraOculta: 'N', indexOculto: 2, dicaAudio: 'consoante que falta em Pinguim' },
            { nome: 'COELHO', emoji: '🐰', letraOculta: 'L', indexOculto: 3, dicaAudio: 'consoante que falta em Coelho' },
            { nome: 'MORANGO', emoji: '🍓', letraOculta: 'N', indexOculto: 4, dicaAudio: 'consoante que falta em Morango' }
        ],
        monta: [
            { nome: 'SOL', emoji: '☀️' }, { nome: 'MEL', emoji: '🍯' }, { nome: 'PAO', emoji: '🍞' },
            { nome: 'BOLA', emoji: '⚽' }, { nome: 'GATO', emoji: '🐱' }, { nome: 'SAPO', emoji: '🐸' },
            { nome: 'CASA', emoji: '🏠' }, { nome: 'PIPA', emoji: '🪁' }, { nome: 'DADO', emoji: '🎲' }
        ]
    };

    const palavras = dicPalavras[nivel];
    let palavraAtual = null;

    if (nivel === 'monta') {
        let letrasSelecionadas = [];

        const jogarRodadaMonta = () => {
            palavraAtual = palavras[Math.floor(Math.random() * palavras.length)];
            letrasSelecionadas = [];

            // Mistura letras da palavra
            let letrasEmbaralhadas = palavraAtual.nome.split('').sort(() => 0.5 - Math.random());

            const renderMonta = () => {
                let lacunasHtml = '';
                for (let i = 0; i < palavraAtual.nome.length; i++) {
                    const letra = letrasSelecionadas[i] || '&nbsp;';
                    let cor = letrasSelecionadas[i] ? 'var(--secondary)' : 'var(--text)';
                    lacunasHtml += `<span class="monta-lacuna" style="display:inline-block; margin:0 5px; width:45px; text-align:center; border-bottom:4px solid ${cor}; color: ${cor}; font-size: 3rem;">${letra}</span>`;
                }

                mainContent.innerHTML = `
                    <button class="back-btn" id="btn-voltar-niveis">⬅️ Voltar</button>
                    <h2 style="text-align: center; margin-bottom: 1rem; font-size: 2.5rem;">Monte a Palavra!</h2>
                    
                    <div class="silabas-container" id="game-area">
                        <div style="font-size: 8rem; margin: 1rem 0;" class="animate-pop">${palavraAtual.emoji}</div>
                        <div style="font-weight: bold; margin-bottom: 2rem;">
                            ${lacunasHtml}
                        </div>
                        
                        <div style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;" id="letras-disponiveis">
                            ${letrasEmbaralhadas.map((l, index) => `
                                <div class="letter-block consoante btn-monta" data-letra="${l}" data-index="${index}">${l}</div>
                            `).join('')}
                        </div>
                        <h3 id="mensagem-feedback" style="margin-top:2rem; font-size:2rem; min-height: 40px;"></h3>
                    </div>
                `;

                document.getElementById('btn-voltar-niveis').addEventListener('click', () => renderMiniJogos());

                // Verifica termino
                if (letrasSelecionadas.length === palavraAtual.nome.length) {
                    const palavraFormada = letrasSelecionadas.join('');
                    if (palavraFormada === palavraAtual.nome) {
                        falarTexto('Você montou a palavra ' + palavraAtual.nome + '! Parabéns!');
                        document.getElementById('mensagem-feedback').innerText = '🎉 Parabéns! 🎉';
                        document.getElementById('mensagem-feedback').style.color = 'var(--secondary)';
                        addEstrela(); addEstrela(); addEstrela();
                        setTimeout(jogarRodadaMonta, 3500);
                    } else {
                        falarTexto('Ops! Palavra incorreta.');
                        document.getElementById('mensagem-feedback').innerText = '❌ Tente de novo!';
                        document.getElementById('mensagem-feedback').style.color = 'var(--primary)';
                        setTimeout(jogarRodadaMonta, 2500);
                    }
                    return;
                }

                document.querySelectorAll('.btn-monta').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const l = e.target.dataset.letra;
                        const idx = e.target.dataset.index;

                        letrasSelecionadas.push(l);
                        letrasEmbaralhadas.splice(idx, 1);

                        falarTexto(l);
                        renderMonta();
                    });
                });
            };

            falarTexto('Monte a palavra ' + palavraAtual.nome);
            renderMonta();
        };

        jogarRodadaMonta();

    } else if (nivel === 'hero') {
        mainContent.innerHTML = `
            <button class="back-btn" id="btn-voltar-niveis">⬅️ Voltar</button>
            <h2 style="text-align: center; margin-bottom: 2rem; font-size: 2.5rem;">Alfabeto Hero - Níveis</h2>
            
            <div class="dashboard-grid" style="max-width: 800px; margin: 0 auto;">
                <div class="module-card" style="border-color: #4ECDC4" data-nivel="hero-facil">
                    <div class="module-icon">🐢</div>
                    <h2 class="module-title">Fácil</h2>
                    <p class="module-desc">Mais devagar, bom para começar!</p>
                </div>
                
                <div class="module-card" style="border-color: #FFE66D" data-nivel="hero-medio">
                    <div class="module-icon">🚶</div>
                    <h2 class="module-title">Médio</h2>
                    <p class="module-desc">Velocidade normal.</p>
                </div>

                <div class="module-card" style="border-color: #FF6B6B" data-nivel="hero-dificil">
                    <div class="module-icon">🚀</div>
                    <h2 class="module-title">Difícil</h2>
                    <p class="module-desc">Muito rápido! Boa sorte!</p>
                </div>
            </div>
        `;

        document.getElementById('btn-voltar-niveis').addEventListener('click', () => renderMiniJogos());
        document.querySelectorAll('.module-card[data-nivel]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const nivelEscolhido = e.currentTarget.dataset.nivel;
                renderMiniJogos(nivelEscolhido);
            });
        });

    } else if (nivel && nivel.startsWith('hero-')) {
        let isPlaying = true;
        let scoreHero = 0;
        let notasArray = [];
        let animationId;
        let lastSpawn = 0;

        let speed = 2;
        let spawnRate = 1200;
        let maxNotas = 5;

        if (nivel === 'hero-facil') {
            speed = 1.0;
            spawnRate = 2500;
            maxNotas = 2;
        } else if (nivel === 'hero-medio') {
            speed = 2.0;
            spawnRate = 1200;
            maxNotas = 4;
        } else if (nivel === 'hero-dificil') {
            speed = 3.2;
            spawnRate = 800;
            maxNotas = 8;
        }

        const containerHeight = 400;

        mainContent.innerHTML = `
            <button class="back-btn" id="btn-voltar-niveis">⬅️ Voltar</button>
            <h2 style="text-align: center; margin-bottom: 1rem; font-size: 2.5rem;">Alfabeto Hero 🎸</h2>
            
            <div class="hero-score-board" style="max-width: 800px; margin: 0 auto 1rem auto;">
                <div style="font-size: 1.5rem; font-weight: bold;">Pontos: <span id="hero-score" style="color: var(--primary);">0</span></div>
                <div style="font-size: 1.2rem; color: #666;">Pressione as letras no teclado!</div>
            </div>

            <div class="hero-container" id="hero-game-area" style="max-width: 800px; margin: 0 auto;">
                <div class="hero-target-zone">ZONA DE ACERTO</div>
            </div>
            <h3 id="mensagem-feedback" style="margin-top:1rem; font-size:2rem; min-height: 40px; text-align:center;"></h3>
        `;

        const btnVoltar = document.getElementById('btn-voltar-niveis');
        const gameArea = document.getElementById('hero-game-area');
        const scoreEl = document.getElementById('hero-score');

        const spawnNota = () => {
            const letraObj = letras[Math.floor(Math.random() * letras.length)];
            const notaEl = document.createElement('div');
            notaEl.classList.add('hero-note', letraObj.tipo);
            notaEl.innerText = letraObj.letra;

            const areaWidth = gameArea.clientWidth || 800;
            const startX = 10 + Math.random() * (areaWidth - 80);
            notaEl.style.left = startX + 'px';
            notaEl.style.top = '-60px';

            gameArea.appendChild(notaEl);

            notasArray.push({
                el: notaEl,
                y: -60,
                letra: letraObj.letra
            });

            if (nivel === 'hero-facil') {
                if (spawnRate > 1500) spawnRate -= 10;
                if (speed < 2.0) speed += 0.02;
            } else if (nivel === 'hero-medio') {
                if (spawnRate > 700) spawnRate -= 15;
                if (speed < 4.0) speed += 0.04;
            } else if (nivel === 'hero-dificil') {
                if (spawnRate > 400) spawnRate -= 20;
                if (speed < 6.5) speed += 0.06;
            }
        };

        const loop = (timestamp) => {
            if (!isPlaying) return;

            if (timestamp - lastSpawn > spawnRate && notasArray.length < maxNotas) {
                spawnNota();
                lastSpawn = timestamp;
            }

            for (let i = notasArray.length - 1; i >= 0; i--) {
                let nota = notasArray[i];
                nota.y += speed;
                nota.el.style.top = nota.y + 'px';

                if (nota.y > containerHeight) {
                    nota.el.remove();
                    notasArray.splice(i, 1);
                    scoreHero = Math.max(0, scoreHero - 5);
                    scoreEl.innerText = scoreHero;

                    gameArea.style.boxShadow = 'inset 0 0 20px rgba(255,0,0,0.8)';
                    setTimeout(() => gameArea.style.boxShadow = 'inset 0 0 20px rgba(0,0,0,0.5)', 200);
                }
            }

            animationId = requestAnimationFrame(loop);
        };

        const handleKeyDownHero = (e) => {
            if (!isPlaying) return;
            const key = e.key.toUpperCase();

            if (!/^[A-Z]$/.test(key)) return;

            let targetIdx = -1;
            let maxY = -100;

            for (let i = 0; i < notasArray.length; i++) {
                if (notasArray[i].letra === key && notasArray[i].y > maxY) {
                    maxY = notasArray[i].y;
                    targetIdx = i;
                }
            }

            if (targetIdx !== -1) {
                const nota = notasArray[targetIdx];
                let pointsEarned = 0;

                if (nota.y > containerHeight - 120) {
                    pointsEarned = 15;
                    addEstrela();
                    nota.el.style.transform = 'scale(1.5)';
                    nota.el.style.opacity = '0';
                    falarTexto(key);
                } else if (nota.y > 0) {
                    pointsEarned = 5;
                    nota.el.style.transform = 'scale(1.2)';
                    nota.el.style.opacity = '0';
                    falarTexto(key, true);
                }

                scoreHero += pointsEarned;
                scoreEl.innerText = scoreHero;

                const floatingText = document.createElement('div');
                floatingText.innerText = '+' + pointsEarned;
                floatingText.style.position = 'absolute';
                floatingText.style.left = nota.el.style.left;
                floatingText.style.top = (nota.y - 20) + 'px';
                floatingText.style.color = '#FFE66D';
                floatingText.style.fontSize = '2rem';
                floatingText.style.fontWeight = 'bold';
                floatingText.style.textShadow = '0 2px 4px rgba(0,0,0,0.5)';
                floatingText.style.transition = 'all 0.5s ease-out';
                gameArea.appendChild(floatingText);

                setTimeout(() => {
                    floatingText.style.top = (nota.y - 60) + 'px';
                    floatingText.style.opacity = '0';
                }, 10);
                setTimeout(() => floatingText.remove(), 500);

                const elToRemove = nota.el;
                setTimeout(() => {
                    if (elToRemove && elToRemove.parentNode) elToRemove.remove();
                }, 150);
                notasArray.splice(targetIdx, 1);

            } else {
                scoreHero = Math.max(0, scoreHero - 2);
                scoreEl.innerText = scoreHero;
                document.getElementById('mensagem-feedback').innerText = '❌ Letra Errada!';
                document.getElementById('mensagem-feedback').style.color = 'var(--primary)';
                setTimeout(() => {
                    if (document.getElementById('mensagem-feedback').innerText === '❌ Letra Errada!') {
                        document.getElementById('mensagem-feedback').innerText = '';
                    }
                }, 1000);
            }
        };

        document.addEventListener('keydown', handleKeyDownHero);

        btnVoltar.addEventListener('click', () => {
            isPlaying = false;
            cancelAnimationFrame(animationId);
            document.removeEventListener('keydown', handleKeyDownHero);
            renderMiniJogos('hero');
        });

        falarTexto('Prepare-se! Pressione as letras no teclado antes que caiam!');
        setTimeout(() => {
            if (!isPlaying) return;
            lastSpawn = performance.now();
            animationId = requestAnimationFrame(loop);
        }, 3000);

    } else {
        const jogarRodada = () => {
            palavraAtual = palavras[Math.floor(Math.random() * palavras.length)];

            // Pega duas letras aleatórias que não são a correta
            let letrasErradas = letras
                .map(l => l.letra)
                .filter(l => l !== palavraAtual.letraOculta)
                .sort(() => 0.5 - Math.random())
                .slice(0, 2);

            let opcoes = [palavraAtual.letraOculta, ...letrasErradas].sort(() => 0.5 - Math.random());

            // Monta a palavra com a lacuna
            let palavraRenderizada = '';
            for (let i = 0; i < palavraAtual.nome.length; i++) {
                if (i === palavraAtual.indexOculto) {
                    palavraRenderizada += `<span id="lacuna" style="display: inline-block; min-width: 50px; text-align: center; border-bottom: 4px solid var(--text); color: var(--text); margin: 0 4px;">&nbsp;</span>`;
                } else {
                    palavraRenderizada += palavraAtual.nome[i];
                }
            }

            let titulo = nivel === 'facil' ? 'Qual é a letra inicial?' : 'Qual letra está faltando?';

            mainContent.innerHTML = `
                <button class="back-btn" id="btn-voltar-niveis">⬅️ Voltar</button>
                <h2 style="text-align: center; margin-bottom: 1rem; font-size: 2.5rem;">${titulo}</h2>
                
                <div class="silabas-container" id="game-area">
                    <div style="font-size: 8rem; margin: 1rem 0;" class="animate-pop">${palavraAtual.emoji}</div>
                    <div style="font-size: 3rem; font-weight: bold; margin-bottom: 2rem; letter-spacing: 5px;">
                        ${palavraRenderizada}
                    </div>
                    
                    <div style="display: flex; gap: 2rem;">
                        ${opcoes.map(op => `
                            <div class="letter-block consoante btn-opcao" data-letra="${op}">${op}</div>
                        `).join('')}
                    </div>
                    <h3 id="mensagem-feedback" style="margin-top:2rem; font-size:2rem; min-height: 40px;"></h3>
                </div>
            `;

            document.getElementById('btn-voltar-niveis').addEventListener('click', () => renderMiniJogos());

            falarTexto(palavraAtual.dicaAudio);

            document.querySelectorAll('.btn-opcao').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const escolhida = e.target.dataset.letra;
                    const lacuna = document.getElementById('lacuna');

                    lacuna.innerText = escolhida;

                    if (escolhida === palavraAtual.letraOculta) {
                        lacuna.style.color = 'var(--secondary)'; // Verde
                        lacuna.style.borderColor = 'var(--secondary)';

                        falarTexto('Muito bem! ' + palavraAtual.nome);
                        document.getElementById('mensagem-feedback').innerText = '🎉 Parabéns! 🎉';
                        document.getElementById('mensagem-feedback').style.color = 'var(--secondary)';
                        addEstrela();
                        addEstrela();

                        setTimeout(jogarRodada, 2500);
                    } else {
                        lacuna.style.color = 'var(--primary)'; // Vermelho
                        lacuna.style.borderColor = 'var(--primary)';

                        falarTexto('Ops! Tente novamente.');
                        document.getElementById('mensagem-feedback').innerText = '❌ Tente de novo!';
                        document.getElementById('mensagem-feedback').style.color = 'var(--primary)';
                        e.target.style.opacity = '0.5';
                        e.target.style.pointerEvents = 'none';
                    }
                });
            });
        };

        jogarRodada();
    }
}

// Módulo Matemática
function renderMMatematica(filtro = '1a20') {
    const numeros = {
        '1a20': [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
        dezenas: [10, 20, 30, 40, 50, 60, 70, 80, 90],
        centenas: [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000]
    };

    let dezenaAtual = 20;
    let somaFormada = '';

    // Estado para o desafio
    let desNum1 = 0;
    let desNum2 = 0;
    let desOpcoes = [];

    const gerarDesafio = () => {
        desNum1 = Math.floor(Math.random() * 10) + 1;
        desNum2 = Math.floor(Math.random() * 10) + 1;
        const resp = desNum1 + desNum2;

        let erradas = [
            resp + Math.floor(Math.random() * 3) + 1,
            Math.abs(resp - (Math.floor(Math.random() * 3) + 1)) || (resp + 5)
        ];
        desOpcoes = [resp, ...erradas].sort(() => 0.5 - Math.random());
    };

    if (filtro === 'desafio') gerarDesafio();

    const renderView = (abaAtual) => {
        const headerHtml = `
            <button class="back-btn" id="btn-voltar-math">⬅️ Voltar</button>
            <h2 style="text-align: center; margin-bottom: 1rem; font-size: 2.5rem;">Matemática Mágica</h2>
            
            <div class="filter-controls" style="flex-wrap: wrap; justify-content: center;">
                <button class="filter-btn ${abaAtual === '1a20' ? 'active' : ''}" style="${abaAtual === '1a20' ? 'background: #AF7AC5; border-color: #AF7AC5; color: white;' : ''}" data-filter="1a20">1 ao 20</button>
                <button class="filter-btn ${abaAtual === 'dezenas' ? 'active' : ''}" style="${abaAtual === 'dezenas' ? 'background: #AF7AC5; border-color: #AF7AC5; color: white;' : ''}" data-filter="dezenas">Dezenas</button>
                <button class="filter-btn ${abaAtual === 'centenas' ? 'active' : ''}" style="${abaAtual === 'centenas' ? 'background: #AF7AC5; border-color: #AF7AC5; color: white;' : ''}" data-filter="centenas">Centenas</button>
                <button class="filter-btn ${abaAtual === 'juntar' ? 'active' : ''}" style="${abaAtual === 'juntar' ? 'background: #AF7AC5; border-color: #AF7AC5; color: white;' : ''}" data-filter="juntar">Juntar 🔢</button>
                <button class="filter-btn ${abaAtual === 'desafio' ? 'active' : ''}" style="${abaAtual === 'desafio' ? 'background: #AF7AC5; border-color: #AF7AC5; color: white;' : ''}" data-filter="desafio">Desafio 🧩</button>
            </div>
        `;

        let bodyHtml = '';

        if (abaAtual === '1a20' || abaAtual === 'dezenas' || abaAtual === 'centenas') {
            bodyHtml = `
                <div class="letters-grid">
                    ${numeros[abaAtual].map(num => `
                        <div class="letter-block math-block" style="color: #AF7AC5; font-size: ${num >= 100 ? '2.2rem' : '3rem'}; width: 100px; height: 100px;" data-num="${num}">
                            ${num}
                        </div>
                    `).join('')}
                </div>
            `;
        } else if (abaAtual === 'juntar') {
            // Aba de juntar dezenas e unidades
            bodyHtml = `
                <div style="text-align: center; margin-bottom: 2rem;">
                    <p style="font-size: 1.2rem; margin-bottom: 1rem;">Escolha uma dezena:</p>
                    <div style="display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; margin-bottom: 2rem;">
                        ${numeros.dezenas.slice(1).map(dez => `
                            <button class="filter-btn ${dez === dezenaAtual ? 'active' : ''} sel-dezena" style="${dez === dezenaAtual ? 'background: #AF7AC5; border-color: #AF7AC5; color: white;' : ''}" data-dez="${dez}">${dez}</button>
                        `).join('')}
                    </div>
                </div>

                <div class="silabas-container">
                    <div class="math-row">
                        <div class="letter-block animate-pop" style="color: #AF7AC5;">${dezenaAtual}</div>
                        <div>+</div>
                        <div class="vogais-list" style="flex-wrap: wrap; justify-content: center;">
                            ${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(uni => `
                                <div class="letter-block sel-unidade" style="color: var(--secondary); background: var(--card-bg);" data-uni="${uni}">${uni}</div>
                            `).join('')}
                        </div>
                    </div>
                    
                    ${somaFormada !== '' ? `
                        <div style="margin-top: 2rem; display: flex; align-items: center; gap: 1rem;">
                            <span style="font-size: 3rem; font-weight: bold;">=</span>
                            <div class="result-block" style="background: #AF7AC5; color: white;">${somaFormada}</div>
                        </div>
                    ` : ''}
                </div>
            `;
        } else if (abaAtual === 'desafio') {
            bodyHtml = `
                <div class="silabas-container">
                    <h3 style="font-size: 2rem; margin-bottom: 2rem; text-align: center;">Quanto é?</h3>
                    <div class="math-row" style="margin-bottom: 2rem;">
                        <div class="letter-block" style="color: #AF7AC5; font-size: 4rem;">${desNum1}</div>
                        <div style="font-size: 4rem;">+</div>
                        <div class="letter-block" style="color: #AF7AC5; font-size: 4rem;">${desNum2}</div>
                        <div style="font-size: 4rem;">=</div>
                        <div class="letter-block" style="border: 4px dashed #AF7AC5; background: transparent; font-size: 4rem;" id="lacuna-math">?</div>
                    </div>

                    <div style="display: flex; gap: 1.5rem; justify-content: center;">
                        ${desOpcoes.map(op => `
                            <div class="letter-block btn-op-math" style="background: var(--card-bg); font-size: 3rem; cursor: pointer;" data-val="${op}">${op}</div>
                        `).join('')}
                    </div>
                    <h3 id="mensagem-feedback-math" style="margin-top:2rem; font-size:2rem; min-height: 40px; text-align: center;"></h3>
                </div>
            `;
        }

        mainContent.innerHTML = headerHtml + bodyHtml;

        // Eventos Globais Módulo
        document.getElementById('btn-voltar-math').addEventListener('click', renderDashboard);

        document.querySelectorAll('.filter-btn[data-filter]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                somaFormada = '';
                const novaAba = e.target.dataset.filter;
                if (novaAba === 'desafio') gerarDesafio();
                renderView(novaAba);
            });
        });

        if (abaAtual === '1a20' || abaAtual === 'dezenas' || abaAtual === 'centenas') {
            document.querySelectorAll('.math-block').forEach(block => {
                block.addEventListener('click', (e) => {
                    const num = e.target.dataset.num;
                    falarTexto(num);
                    e.target.classList.remove('animate-pop');
                    void e.target.offsetWidth;
                    e.target.classList.add('animate-pop');

                    if (Math.random() > 0.6) addEstrela();
                });
            });
        } else if (abaAtual === 'juntar') {
            document.querySelectorAll('.sel-dezena').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    dezenaAtual = parseInt(e.target.dataset.dez);
                    somaFormada = '';
                    falarTexto(dezenaAtual.toString());
                    renderView('juntar');
                });
            });

            document.querySelectorAll('.sel-unidade').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const unidade = parseInt(e.target.dataset.uni);
                    somaFormada = dezenaAtual + unidade;

                    falarTexto(dezenaAtual.toString());
                    setTimeout(() => falarTexto(unidade.toString()), 800);
                    setTimeout(() => falarTexto(somaFormada.toString()), 1800);

                    addEstrela();
                    renderView('juntar');
                });
            });
        } else if (abaAtual === 'desafio') {
            document.querySelectorAll('.btn-op-math').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const respEscolhida = parseInt(e.target.dataset.val);
                    const respCorreta = desNum1 + desNum2;
                    const lacuna = document.getElementById('lacuna-math');

                    lacuna.innerText = respEscolhida;

                    if (respEscolhida === respCorreta) {
                        lacuna.style.color = 'white';
                        lacuna.style.background = 'var(--secondary)';
                        lacuna.style.borderColor = 'var(--secondary)';

                        falarTexto('Correto! ' + respCorreta);
                        document.getElementById('mensagem-feedback-math').innerText = '🎉 Muito bem! 🎉';
                        document.getElementById('mensagem-feedback-math').style.color = 'var(--secondary)';
                        addEstrela(); addEstrela();

                        setTimeout(() => {
                            gerarDesafio();
                            renderView('desafio');
                        }, 2500);
                    } else {
                        lacuna.style.color = 'white';
                        lacuna.style.background = 'var(--primary)';
                        lacuna.style.borderColor = 'var(--primary)';

                        falarTexto('Tente novamente.');
                        document.getElementById('mensagem-feedback-math').innerText = '❌ Tente de novo! ❌';
                        document.getElementById('mensagem-feedback-math').style.color = 'var(--primary)';

                        setTimeout(() => {
                            lacuna.innerText = '?';
                            lacuna.style.background = 'transparent';
                            lacuna.style.color = '#AF7AC5';
                            lacuna.style.borderColor = '#AF7AC5';
                            document.getElementById('mensagem-feedback-math').innerText = '';
                        }, 1500);
                    }
                });
            });
        }
    };

    renderView(filtro);
}

function renderWelcome() {
    mainContent.innerHTML = `
        <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 60vh; text-align: center;">
            <div style="font-size: 6rem; margin-bottom: 2rem;" class="animate-pop">🎈</div>
            <h2 style="font-size: 3rem; margin-bottom: 2rem; color: var(--text);">Quem vai jogar agora?</h2>
            
            <div style="display: flex; gap: 2rem; justify-content: center; flex-wrap: wrap;">
                <button class="btn-iniciar" data-genero="menina" style="background: var(--primary); color: white; border: none; padding: 1.5rem 3rem; font-size: 2rem; border-radius: 50px; cursor: pointer; display: flex; align-items: center; gap: 1rem; box-shadow: 0 8px 15px rgba(255, 107, 107, 0.3); transition: transform 0.2s;">
                    👧 Sou Menina!
                </button>

                <button class="btn-iniciar" data-genero="menino" style="background: var(--secondary); color: white; border: none; padding: 1.5rem 3rem; font-size: 2rem; border-radius: 50px; cursor: pointer; display: flex; align-items: center; gap: 1rem; box-shadow: 0 8px 15px rgba(78, 205, 196, 0.3); transition: transform 0.2s;">
                    👦 Sou Menino!
                </button>
            </div>
        </div>
    `;

    document.querySelectorAll('.btn-iniciar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const genero = e.currentTarget.dataset.genero;
            e.currentTarget.style.transform = 'scale(0.9)';

            setTimeout(() => {
                const headerEl = document.querySelector('.header');
                if (genero === 'menina') {
                    falarTexto('Bem-vinda ao nosso joguinho, princesa! Vamos aprender brincando!');
                    headerEl.style.background = 'linear-gradient(135deg, #FF6B6B, #FF8E8E)';
                } else {
                    falarTexto('Bem-vindo ao nosso joguinho, campeão! Vamos aprender brincando!');
                    headerEl.style.background = 'linear-gradient(135deg, #4A90E2, #5CBEFF)';
                }

                renderDashboard();
            }, 300);
        });
    });
}

// Iniciar a blicação com a tela de boas vindas
renderWelcome();
