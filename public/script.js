// VERIFICAR SE O USUÁRIO ESTÁ LOGADO
const usuarioLogado = sessionStorage.getItem("usuarioLogado");

if (!usuarioLogado) {
    window.location.href = "/login.html";
}

// API DE PRODUTOS
const API_URL = '/api/produtos';

// ELEMENTOS DO HTML
const formProduto = document.getElementById('formProduto');
const produtoId = document.getElementById('produtoId');
const nome = document.getElementById('nome');
const descricao = document.getElementById('descricao');
const preco = document.getElementById('preco');
const listaProdutos = document.getElementById('listaProduto');
const mensagem = document.getElementById('mensagem');
const tituloFormulario = document.getElementById('tituloFormulario');
const btnSalvar = document.getElementById('btnSalvar');
const btnCancelar = document.getElementById('btnCancelar');

// MOSTRAR MENSAGEM
function mostrarMensagem(texto, tipo = 'sucesso') {
    mensagem.textContent = texto;
    mensagem.className = tipo;
}

// LIMPAR FORMULÁRIO
function limparFormulario() {
    formProduto.reset();
    produtoId.value = '';
    tituloFormulario.textContent = 'Novo Produto';
    btnSalvar.textContent = 'Cadastrar Produto';
    btnCancelar.hidden = true;
}

// FORMATAR PREÇO
function formatarPreco(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

// LISTAR PRODUTOS
async function listarProdutos() {
    try {
        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Não foi possível consultar os produtos.');
        }

        const produtos = await resposta.json();
        listaProdutos.innerHTML = '';

        if (produtos.length === 0) {
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');

            coluna.colSpan = 5;
            coluna.textContent = 'Nenhum produto cadastrado';

            linha.appendChild(coluna);
            listaProdutos.appendChild(linha);
            return;
        }

        produtos.forEach(produto => {
            const linha = document.createElement('tr');

            [
                produto.id,
                produto.nome,
                produto.descricao || '-',
                formatarPreco(produto.preco)
            ].forEach(valor => {
                const coluna = document.createElement('td');
                coluna.textContent = valor;
                linha.appendChild(coluna);
            });

            // BOTÕES DE AÇÃO
            const colunaAcoes = document.createElement('td');
            const grupoBotoes = document.createElement('div');

            grupoBotoes.className = 'acoes';

            const botaoEditar = document.createElement('button');
            botaoEditar.type = 'button';
            botaoEditar.textContent = 'Editar';

            botaoEditar.addEventListener('click', () => {
                prepararEdicaoProduto(produto);
            });

            const botaoExcluir = document.createElement('button');
            botaoExcluir.type = 'button';
            botaoExcluir.textContent = 'Excluir';
            botaoExcluir.className = 'excluir';

            botaoExcluir.addEventListener('click', () => {
                excluirProduto(produto.id);
            });

            grupoBotoes.append(botaoEditar, botaoExcluir);
            colunaAcoes.appendChild(grupoBotoes);
            linha.appendChild(colunaAcoes);

            listaProdutos.appendChild(linha);
        });

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// CADASTRAR OU ATUALIZAR PRODUTO
formProduto.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const dadosProduto = {
        nome: nome.value.trim(),
        descricao: descricao.value.trim(),
        preco: Number(preco.value)
    };

    const estaEditando = produtoId.value !== '';

    const url = estaEditando
        ? `${API_URL}/${produtoId.value}`
        : API_URL;

    const metodo = estaEditando ? 'PUT' : 'POST';

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosProduto)
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao salvar produto.');
        }

        mostrarMensagem(resultado.mensagem, 'sucesso');
        limparFormulario();
        listarProdutos();

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
});

// PREPARAR EDIÇÃO
function prepararEdicaoProduto(produto) {
    produtoId.value = produto.id;
    nome.value = produto.nome;
    descricao.value = produto.descricao || '';
    preco.value = Number(produto.preco).toFixed(2);

    tituloFormulario.textContent = 'Editar Produto';
    btnSalvar.textContent = 'Salvar alterações';
    btnCancelar.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// EXCLUIR PRODUTO
async function excluirProduto(id) {
    const confirmou = window.confirm(
        'Deseja realmente excluir este produto?'
    );

    if (!confirmou) return;

    try {
        const resposta = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao excluir produto.');
        }

        mostrarMensagem(resultado.mensagem, 'sucesso');
        listarProdutos();

    } catch (erro) {
        mostrarMensagem(erro.message, 'erro');
    }
}

// LISTAR HISTÓRICO DE LOGINS
async function listarLogins() {
    const listaLogins = document.getElementById('listaLogins');

    if (!listaLogins) return;

    try {
        const resposta = await fetch('/api/usuarios/historico');

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar o histórico.');
        }

        const logins = await resposta.json();

        listaLogins.innerHTML = '';

        if (logins.length === 0) {
            const linha = document.createElement('tr');
            const coluna = document.createElement('td');

            coluna.colSpan = 3;
            coluna.textContent = 'Nenhum acesso registrado.';

            linha.appendChild(coluna);
            listaLogins.appendChild(linha);
            return;
        }

        logins.forEach(login => {
            const linha = document.createElement('tr');

            const colunaNome = document.createElement('td');
            colunaNome.textContent = login.nome;

            const colunaEmail = document.createElement('td');
            colunaEmail.textContent = login.email;

            const colunaData = document.createElement('td');
            colunaData.textContent = new Date(
                login.data_hora
            ).toLocaleString('pt-BR');

            linha.append(
                colunaNome,
                colunaEmail,
                colunaData
            );

            listaLogins.appendChild(linha);
        });

    } catch (erro) {
        console.error('Erro ao carregar histórico:', erro);
    }
}

// BOTÕES
btnCancelar.addEventListener('click', limparFormulario);

// CARREGAR DADOS AO ABRIR A PÁGINA
listarProdutos();
listarLogins();