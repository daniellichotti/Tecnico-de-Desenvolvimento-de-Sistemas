# 1 Criando o container com MySQL e modelando o banco:
```
docker run -d --name libraryAPI-sql -e MYSQL_ROOT_PASSWORD=123 -e MYSQL_DATABASE=library-db -p 3307:3306 mysql:8

docker ps (Use esse comando para listar os containers e verificar o CONTAINER ID que será utilizado no comando seguinte)
docker exec -it (CONTAINER ID) mysql -u root -p
```
Depois de aparecer o 'mysql>' basta inserir as seguintes queries de exemplo para modelar o banco:

use library-db

CREATE TABLE books (
     id VARCHAR(36) PRIMARY KEY,
     title VARCHAR(100) NOT NULL,
     author VARCHAR(100) NOT NULL,
     year INT NOT NULL,
     genre VARCHAR(100),
     available BOOLEAN NOT NULL DEFAULT TRUE
 );

 INSERT INTO books (id, title, author, year, genre)
 VALUES ('123e4567-e89b-12d3-a456-426614174000', 'O Senhor dos Anéis', 'J.R.R. Tolkien', 1954, 'Aventura');


API com FASTIFY
Crie uma pasta e entre nela
Insira o comando a seguir para iniciar um projeto node: npm init -y
Entrar no package.json e alterar "type" para "module"
Adicionar ',' depois de "test" e acrescentar: "dev": "node --watch server.js"
Instalar as bibliotecas que iremos utilizar com o comando: npm install fastify uuid dotenv mysql2 @fastify/cors