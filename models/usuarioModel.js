
const db = require("../config/database.js");
const cripto = require("../utils/cripto.js");

// Cadastrar usuário
const cadastrar = async ({ nome, email, senha, isAdmin }) => {
    const senhaHash = cripto.gerarHash(senha);

    const [resultado] = await db.query(
        "INSERT INTO usuarios VALUES (DEFAULT, ?, ?, ?, ?)",
        [nome, email, senhaHash, isAdmin]
    );

    return {
        id: resultado.insertId,
        nome,
        email,
        isAdmin
    };
};

// Fazer login
const login = async ({ email, senha }) => {
    const [linha] = await db.query(
        "SELECT * FROM usuarios WHERE email = ?",
        [email]
    );

    if (
        linha.length === 0 ||
        cripto.verificarSenha(senha, linha[0].senha) === false
    ) {
        return [];
    }

    const usuario = linha[0];

    // Registrar cada login bem-sucedido
    await db.query(
        "INSERT INTO historico_logins (usuario_id) VALUES (?)",
        [usuario.id]
    );

    delete usuario.senha;

    return [usuario];
};

// Listar histórico de logins
const listarLogins = async () => {
    const [linhas] = await db.query(`
        SELECT
            usuarios.nome,
            usuarios.email,
            historico_logins.data_hora
        FROM historico_logins
        INNER JOIN usuarios
            ON historico_logins.usuario_id = usuarios.id
        ORDER BY historico_logins.data_hora DESC
    `);

    return linhas;
};

module.exports = {
    cadastrar,
    login,
    listarLogins
};
