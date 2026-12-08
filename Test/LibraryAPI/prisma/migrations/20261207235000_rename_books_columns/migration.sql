-- Renomeia colunas para os nomes usados pela API e troca o id para UUID (preserva os dados)
ALTER TABLE `books`
    MODIFY `id` VARCHAR(36) NOT NULL,
    RENAME COLUMN `titulo` TO `title`,
    RENAME COLUMN `autor` TO `author`,
    RENAME COLUMN `ano_publicacao` TO `year`,
    RENAME COLUMN `genero` TO `genre`,
    RENAME COLUMN `disponivel` TO `available`;
