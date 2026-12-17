/* Prévia do portfólio: abre uma janela com o site inteiro em uma tira vertical.
   Cada página do site é uma captura de tela completa, empilhada uma embaixo da outra.
   As imagens ficam em imagens/portfolio/telas/. Para atualizar um projeto, troque a
   imagem ou acrescente uma página na lista abaixo. */
(function () {
    'use strict';

    var PASTA = 'imagens/portfolio/telas/';

    var PROJETOS = {
        dojo: {
            nome: 'Dojo Terazake',
            paginas: [{ arquivo: 'dojo-1.webp', titulo: 'Página inicial', w: 1200, h: 2492 }]
        },
        requinte: {
            nome: 'Requinte Modas',
            paginas: [{ arquivo: 'requinte-1.webp', titulo: 'Página inicial', w: 1200, h: 2756 }]
        },
        clinica: {
            nome: 'Clínica Dr. Ronaldo Leão Costa',
            paginas: [{ arquivo: 'clinica-1.webp', titulo: 'Página inicial', w: 1200, h: 4496 }]
        },
        menino: {
            nome: 'Escola Menino Jesus',
            paginas: [{ arquivo: 'menino-1.webp', titulo: 'Página inicial', w: 1200, h: 2942 }]
        },
        letras: {
            nome: 'Centro Educacional Letras & Cores',
            paginas: [
                { arquivo: 'letras-1.webp', titulo: 'Início', w: 1200, h: 1885 },
                { arquivo: 'letras-2.webp', titulo: 'Sobre', w: 1200, h: 1020 },
                { arquivo: 'letras-3.webp', titulo: 'Galeria', w: 1200, h: 2649 },
                { arquivo: 'letras-4.webp', titulo: 'Eventos', w: 1200, h: 1704 },
                { arquivo: 'letras-5.webp', titulo: 'Equipe', w: 1200, h: 1397 },
                { arquivo: 'letras-6.webp', titulo: 'Contato', w: 1200, h: 1424 }
            ]
        },
        evluxeduca: {
            nome: 'EVLuxEduca',
            paginas: [{ arquivo: 'evluxeduca-1.webp', titulo: 'Página inicial', w: 1200, h: 5121 }]
        },
        mare: {
            nome: 'Pousada Maré Dourada',
            paginas: [{ arquivo: 'mare-1.webp', titulo: 'Página inicial', w: 1200, h: 9068 }]
        },
        areia: {
            nome: 'Pousada Areia Morna',
            paginas: [{ arquivo: 'areia-1.webp', titulo: 'Página inicial', w: 1200, h: 3259 }]
        }
    };

    var dialogo = document.getElementById('previa-projeto');
    if (!dialogo || typeof dialogo.showModal !== 'function') return;

    var titulo = document.getElementById('previa-titulo');
    var detalhe = document.getElementById('previa-detalhe');
    var tira = dialogo.querySelector('.previa-tira');
    var fechar = dialogo.querySelector('.previa-fechar');
    var origem = null;

    function abrir(id, botao) {
        var projeto = PROJETOS[id];
        if (!projeto) return;
        origem = botao;

        titulo.textContent = projeto.nome;
        var total = projeto.paginas.length;
        detalhe.textContent = total > 1
            ? total + ' páginas · role para ver todas'
            : 'Role para ver o site inteiro';

        tira.textContent = '';
        projeto.paginas.forEach(function (pagina, i) {
            if (total > 1) {
                var rotulo = document.createElement('p');
                rotulo.className = 'previa-rotulo';
                rotulo.textContent = 'Página ' + (i + 1) + ' de ' + total + ' · ' + pagina.titulo;
                tira.appendChild(rotulo);
            }
            var img = document.createElement('img');
            img.src = PASTA + pagina.arquivo;
            img.alt = projeto.nome + ' — ' + pagina.titulo + ' (captura da página inteira)';
            img.width = pagina.w;
            img.height = pagina.h;
            img.decoding = 'async';
            img.loading = i === 0 ? 'eager' : 'lazy';
            img.draggable = false;
            tira.appendChild(img);
        });

        tira.scrollTop = 0;
        document.documentElement.classList.add('previa-aberta');
        dialogo.showModal();
        tira.focus({ preventScroll: true });
    }

    function aoFechar() {
        document.documentElement.classList.remove('previa-aberta');
        tira.textContent = '';
        if (origem && document.contains(origem)) {
            var alvo = origem.classList.contains('portfolio-thumb')
                ? origem.closest('.portfolio-item').querySelector('.portfolio-link')
                : origem;
            if (alvo) alvo.focus({ preventScroll: true });
        }
    }

    document.querySelectorAll('[data-projeto]').forEach(function (botao) {
        botao.addEventListener('click', function () {
            abrir(botao.getAttribute('data-projeto'), botao);
        });
    });

    fechar.addEventListener('click', function () { dialogo.close(); });
    dialogo.addEventListener('close', aoFechar);

    // Clicar fora da janela (no fundo escuro) também fecha
    dialogo.addEventListener('click', function (e) {
        if (e.target === dialogo) dialogo.close();
    });

    // Nada dentro da tira é clicável: sem menu de contexto nem arrastar imagens
    tira.addEventListener('contextmenu', function (e) { e.preventDefault(); });
})();
