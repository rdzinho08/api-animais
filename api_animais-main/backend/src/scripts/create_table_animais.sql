-- Script de criação da tabela de animais
CREATE TABLE IF NOT EXISTS animal (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    especie VARCHAR(100) NOT NULL,
    idade INTEGER NOT NULL CHECK (idade >= 0),
    status_saude VARCHAR(100) NOT NULL
);
