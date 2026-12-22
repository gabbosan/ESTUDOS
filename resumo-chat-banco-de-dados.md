# Resumo do chat: Simulado de Banco de Dados (quiz interativo)

Data de referência: 2026-12-22

## Objetivo
Montar uma página de estudo com as questões de Banco de Dados que errei na prova (das capturas de tela) e as questões do simulado em `.txt`, mantendo o enunciado exatamente como na prova, pois a prova deve repetir.

## O que foi feito
- **index.html**: é o portfólio original da Gabriela, sem alterações. O simulado está em `simulado.html`.
- **Correção de texto**: na questão de tabela (alternativa E), o texto correto é "pode estar repetido".
- **simulado.html + simulado.js**: página interativa com as questões 1 a 6 (prova) e 7 a 20 (treino). Cada alternativa tem uma explicação. Ao escolher uma opção, mostra se acertou ou errou, a explicação e um placar com botão de reiniciar.

## Pendências
- Decidir o arquivo final: `index.html` ou `index.fullhtml`. O arquivo antigo foi renomeado para `bkp7`.
- Trocar as alternativas de radio buttons por botões, e colocar cada questão num card com o enunciado em verde.
- Testar `simulado.html` no navegador (cliques, feedback, placar e figuras).
- Conferir a contagem de atributos de FUNCIONARIO (o diagrama tem 9, a alternativa E diz 8).
- Confirmar se faltam questões: o pedido falava em 28, mas foram encontradas 22 distintas.

## Questões da prova com erro (capturas)
| Questão | Gabarito | Marcada pelo aluno |
|---|---|---|
| 1. DDL | B) CREATE, ALTER e DROP | D |
| 2. Afirmações I a V | E) I, II, III, IV e V | D |
| 3. SQL álgebra V/F | B) V-F-V-V | D |
| 4. ER condomínio | C) um apartamento pertence a, no máximo, um condomínio | A |
| 5. Tabela de pessoas | B) Pessoa(Nome, CPF, Idade, Naturalidade) | D |
| 6. ER empresa | D) Localizacoes pode assumir mais de um valor | A |
