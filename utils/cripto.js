
const crypto = require("crypto");

// Gerar hash da senha
const gerarHash = (senha) => {
    const salt = crypto.randomBytes(16).toString("hex");

    const hash = crypto.scryptSync(senha, salt, 64).toString("hex");

    return `${salt}:${hash}`;
};

// Verificar senha
const verificarSenha = (senha, senhaSalva) => {
    const [salt, hash] = senhaSalva.split(":");

    const hashSalvoBuffer = Buffer.from(hash, "hex");

    const hashDigitadoBuffer = crypto.scryptSync(senha, salt, 64);

    return (
        hashSalvoBuffer.length === hashDigitadoBuffer.length &&
        crypto.timingSafeEqual(hashSalvoBuffer, hashDigitadoBuffer)
    );
};

module.exports = {
    gerarHash,
    verificarSenha
};
