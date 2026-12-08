
-- Cria o banco de dados caso ele ainda não exista
CREATE DATABASE IF NOT EXISTS loja
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Seleciona o banco de dados
USE loja;

-- Cria a tabela de produtos
CREATE TABLE IF NOT EXISTS produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Cria a tabela de usuários
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(200) NOT NULL,
    isadmin BOOLEAN NOT NULL DEFAULT FALSE
);

-- Cria a tabela de histórico de logins
CREATE TABLE IF NOT EXISTS historico_logins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    data_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Insere alguns produtos de exemplo
INSERT INTO produtos (nome, descricao, preco) VALUES
('Teclado', 'Teclado usb', 89.90),
('Mouse', 'Mouse optico', 49.90),
('Monitor', 'Monitor 24 polegadas', 799.90);
