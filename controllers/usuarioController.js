const usuarioModel = require("../models/usuarioModel");

const cadastrar = async (req, res) => {
    try {
        const usuario = await usuarioModel.cadastrar(req.body);

        return res.status(201).json(usuario);
    } catch (err) {
        return res.status(500).json({ mensagem: err.message });
    }
};

const login = async (req, res) => {
    try {
        const usuario = await usuarioModel.login(req.body);

        if (usuario.length === 0) {
            return res.status(401).json({
                info: "E-mail ou senha incorretos"
            });
        }

        return res.status(200).json(usuario[0]);

    } catch (err) {
        return res.status(500).json({ mensagem: err.message });
    }
};

const listarLogins = async (req, res) => {
    try {
        const logins = await usuarioModel.listarLogins();

        return res.status(200).json(logins);
    } catch (err) {
        return res.status(500).json({ mensagem: err.message });
    }
};

module.exports = {
    cadastrar,
    login,
    listarLogins
};