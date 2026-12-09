CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS jogos  (
    id_jogo UUID  PRIMARY KEY DEFAULT uuid_generate_v4(),
    titulo TEXT NOT NULL,
    plataforma VARCHAR(80) NOT NULL,
    genero VARCHAR(80) NOT NULL,
    ano_lancamento INT NOT NULL
);

CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    nome VARCHAR(100) NOT NULL, 
    email VARCHAR(150) NOT NULL UNIQUE,
    senha TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS usuario_jogos(
    id_usuario_jogos UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    usuario_id UUID REFERENCES usuarios(id_usuario),
    jogo_id UUID REFERENCES jogos(id_jogo)
);