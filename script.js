// 1. MAPEAMENTO DOS ELEMENTOS DA VITRINE
const vitrine = document.querySelector('.vitrine-doces');
const botaoCarrinhoTopo = document.querySelector('#btn-carrinho');
const botaoLoginTopo = document.querySelector('#btn-login-topo');

// 2. FUNÇÃO PARA ATUALIZAR O CONTADOR DE ITENS NO TOPO DA PÁGINA
const atualizarContadorCarrinho = () => {
    if (!botaoCarrinhoTopo) return;
    
    const itensSalvos = JSON.parse(localStorage.getItem('carrinho_atual')) || [];
    
    // Calcula o total de itens somando as quantidades de cada doce
    const totalItens = itensSalvos.reduce((acumulador, item) => acumulador + (Number(item.quantidade) || 0), 0);
    
    botaoCarrinhoTopo.textContent = `Carrinho (${totalItens})`;
};

// 3. EVENT DELEGATION: CAPTURA O CLIQUE EM QUALQUER BOTÃO "ADICIONAR" DA VITRINE
if (vitrine) {
    vitrine.addEventListener('click', (evento) => {
        // Verifica se o elemento clicado foi o botão "Adicionar"
        if (evento.target.classList.contains('btn-adicionar-card')) {
            const botaoClicado = evento.target;
            
            // Encontra o "card-doce" pai do botão que foi clicado
            const cardDoce = botaoClicado.closest('.card-doce');
            if (!cardDoce) return;

            // Pega os dados do produto direto dos atributos "data-" do HTML
            const nomeDoce = cardDoce.getAttribute('data-nome');
            const precoDoce = Number(cardDoce.getAttribute('data-preco')) || 0;
            
            // Encontra o campo de quantidade dentro do card atual e lê o valor
            const campoQuantidade = cardDoce.querySelector('.qtd-produto-vitrine');
            const quantidadeDoce = campoQuantidade ? parseInt(campoQuantidade.value, 10) : 1;

            // Validação de segurança para evitar quantidades inválidas
            if (quantidadeDoce < 1) {
                alert('Por favor, selecione pelo menos 1 unidade.');
                return;
            }

            // Executa a lógica de salvar no banco de dados local
            adicionarAoLocalStorage(nomeDoce, precoDoce, quantidadeDoce);

            // 👉 ANIMAR E MUDAR O BOTÃO PARA "ADICIONADO"
            efeitoBotaoAdicionado(botaoClicado);
        }
    });
}

// 4. FUNÇÃO QUE ALTERA O BOTÃO TEMPORARIAMENTE
const efeitoBotaoAdicionado = (botao) => {
    // Guarda o texto original do botão (geralmente "Adicionar")
    const textoOriginal = botao.textContent;
    
    // Altera o texto e adiciona uma classe 
    botao.textContent = 'Adicionado! ✔️';
    botao.style.backgroundColor = '#6D3D2A'; // Cor verde de sucesso
    botao.style.color = '#fff';
    botao.disabled = true; // Desabilita o clique temporariamente para evitar cliques duplos rápidos

    // Após 1.5 segundos (1500 milissegundos), o botão volta ao normal
    setTimeout(() => {
        botao.textContent = textoOriginal;
        botao.style.backgroundColor = ''; // Volta para a cor padrão do seu CSS
        botao.style.color = '';
        botao.disabled = false;
    }, 1500);
};

// 5. FUNÇÃO QUE GERENCIA O BANCO DE DADOS LOCAL (LOCALSTORAGE)
const adicionarAoLocalStorage = (nome, preco, quantidade) => {
    let carrinho = JSON.parse(localStorage.getItem('carrinho_atual')) || [];

    // Verifica se o doce selecionado já está na lista do carrinho
    const doceExistente = carrinho.find(item => item.nome === nome);

    if (doceExistente) {
        // Se já existe, soma a nova quantidade escolhida à quantidade antiga
        doceExistente.quantidade = Number(doceExistente.quantidade) + quantidade;
    } else {
        // Se é um produto novo, adiciona o objeto estruturado no array
        carrinho.push({
            nome: nome,
            preco: preco,
            quantidade: quantidade
        });
    }

    // Salva a lista atualizada de volta na memória do navegador
    localStorage.setItem('carrinho_atual', JSON.stringify(carrinho));

    // Atualiza o contador do topo imediatamente
    atualizarContadorCarrinho();
};

// 6. SEÇÃO DE AUTENTICAÇÃO: IDENTIFICA SE O USUÁRIO JÁ ESTÁ LOGADO
const verificarUsuarioLogado = () => {
    if (!botaoLoginTopo) return;

    const usuarioLogado = JSON.parse(localStorage.getItem('usuario_logado'));

    if (usuarioLogado) {
        // Se o usuário estiver logado, muda o texto do botão de "Login" para o nome dele
        const primeiroNome = usuarioLogado.nome ? usuarioLogado.nome.split(' ')[0] : 'Cliente';
        botaoLoginTopo.textContent = ` Olá, ${primeiroNome}`;
        botaoLoginTopo.href = '#'; // Remove o link para a página de login
    }
};

// 7. EXECUÇÕES INICIAIS AO CARREGAR A VITRINE
atualizarContadorCarrinho();
verificarUsuarioLogado();
