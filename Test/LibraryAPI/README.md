# Enunciado da Questão: API RESTful de Gerenciamento de Livros

**Contexto:**
Você foi contratado para desenvolver o back-end de um sistema de catalogação de uma biblioteca comunitária. O sistema precisa permitir que clientes (como um aplicativo web ou mobile) gerenciem o acervo de livros por meio de uma API RESTful utilizando o formato JSON.

**Objetivo:**
Desenvolva uma API RESTful em sua linguagem/framework de preferência (ex: Node.js/Express, Python/FastAPI, Java/Spring Boot, etc.) capaz de realizar as operações básicas de um CRUD para a entidade **Livro**.

---

## 1. Modelo de Dados
Cada livro deve conter os seguintes atributos:
* `id` (Inteiro ou UUID - gerado automaticamente)
* `titulo` (String - obrigatório)
* `autor` (String - obrigatório)
* `ano_publicacao` (Inteiro - obrigatório)
* `genero` (String - opcional)
* `disponivel` (Booleano - padrão `true`)

---

## 2. Endpoints Obrigatórios

Implemente as seguintes rotas respeitando os métodos HTTP e os códigos de status adequados:

| Método | Rota | Descrição | Status de Sucesso |
| :--- | :--- | :--- | :--- |
| **POST** | `/livros` | Cadastra um novo livro no acervo. | `201 Created` |
| **GET** | `/livros` | Retorna a lista de todos os livros cadastrados. | `200 OK` |
| **GET** | `/livros/{id}` | Retorna os detalhes de um livro específico pelo ID. | `200 OK` |
| **PUT** | `/livros/{id}` | Atualiza todos os dados de um livro existente. | `200 OK` |
| **DELETE** | `/livros/{id}` | Remove um livro do acervo pelo ID. | `204 No Content` |

---

## 3. Regras de Negócio e Validações
1. **Campos Obrigatórios:** Ao criar (`POST`) ou atualizar (`PUT`) um livro, caso `titulo`, `autor` ou `ano_publicacao` não sejam enviados ou estejam vazios, a API deve retornar erro `400 Bad Request` com uma mensagem explicativa em JSON.
2. **Recurso Inexistente:** Nas rotas que recebem `{id}` (`GET`, `PUT`, `DELETE`), caso o ID não exista no banco de dados (ou na lista em memória), a API deve retornar `404 Not Found`.
3. **Ano Válido:** O `ano_publicacao` não pode ser maior que o ano atual (retornar `400 Bad Request` caso seja).

---

## 4. Desafio Bônus (Opcional)
Implemente um filtro via *Query Parameters* na rota `GET /livros` para permitir buscar livros por autor ou disponibilidade.
* *Exemplo:* `GET /livros?autor=Machado&disponivel=true`

---

## Critérios de Avaliação
* Uso correto dos verbos HTTP e Status Codes (`200`, `201`, `204`, `400`, `404`).
* Estruturação e limpeza do código (separação de responsabilidades).
* Tratamento adequado de erros e validações de entrada.
* Persistência dos dados (pode ser em memória utilizando arrays/listas, ou conectada a um banco de dados como SQLite/PostgreSQL).