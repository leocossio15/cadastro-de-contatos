-- Siga o seguinte script SQL para consiguir recriar o banco de dados agenda_bd.

--Criar o banco de dados
CREATE DATABASE agenda_bd;

-- Usar o banco de dados
USE agenda_bd;

-- Criar a tabela de contatos
CREATE TABLE tbl_contatos (
    id INT IDENTITY(1,1) PRIMARY KEY NOT NULL,
    nome VARCHAR(255),
    telefone VARCHAR(20),
    email VARCHAR(255),
    endereco VARCHAR(255)
);
