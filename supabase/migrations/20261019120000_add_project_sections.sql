-- Separa o texto do projeto em seções: description = "o que é"
alter table projects add column features text; -- "o que foi feito", um item por linha
alter table projects add column stack text;    -- tecnologias separadas por vírgula
