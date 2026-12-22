/* =====================================================
   Simulado de Banco de Dados — quiz clicável
   Enunciados da prova: transcritos das capturas em img/
   Treino: do arquivo .txt do simulado (não é questão da prova)
   ===================================================== */
(() => {
  'use strict';

  const IMG = 'img/';

  /* Cada alternativa tem: texto, correta (boolean) e explicacao. */
  const QUESTOES = [
    /* ---------------- QUIZ ---------------- */
    {
      grupo: 'QUIZ',
      titulo: 'Quest 1 — DDL',
      enunciado: 'A linguagem de definição de dados (DDL) dos bancos de dados relacionais compreende os seguintes comandos:',
      alternativas: [
        { letra: 'A', texto: 'INSERT, UPDATE, DELETE', correta: false,
          explicacao: 'Errada. Esses são comandos de manipulação de dados (DML), que alteram linhas, não a estrutura.' },
        { letra: 'B', texto: 'CREATE, ALTER e DROP', correta: true,
          explicacao: 'Correta. CREATE cria, ALTER altera e DROP remove estruturas (tabelas, esquemas). São os comandos de DDL.' },
        { letra: 'C', texto: 'CREATE, ALTER e DROP e GRANT', correta: false,
          explicacao: 'Errada. GRANT concede permissões; é um comando de controle (DCL), não de definição.' },
        { letra: 'D', texto: 'INSERT, UPDATE, DELETE, SELECT', correta: false,
          explicacao: 'Errada. São comandos de manipulação e consulta de dados, não de definição de estruturas.' },
        { letra: 'E', texto: 'INSERT, ALTER, UPDATE e DROP', correta: false,
          explicacao: 'Errada. INSERT e UPDATE são DML. ALTER e DROP são DDL, mas a lista mistura os dois grupos.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest 2 — Afirmações I a V',
      enunciado: 'Dadas as afirmações seguintes,',
      afirmacoes: [
        'I. O desenvolvimento de um sistema de banco de dados, a partir das planilhas do departamento de vendas, é caracterizado como um projeto utilizando dados existentes',
        'II. No modelo relacional, as relações são criadas usando chaves estrangeiras.',
        'III. Uma entidade fraca não pode existir no banco de dados a menos que outro tipo de entidade também exista.',
        'IV. O processo de normalização trata propriedades indesejáveis, tais como: a repetição de informações e a incapacidade de representar certas informações.',
        'V. A linguagem SQL opera principalmente no nível de modelo lógico dos dados.',
      ],
      pergunta: 'Verifica-se que estão corretas:',
      alternativas: [
        { letra: 'A', texto: 'III, IV e V, apenas.', correta: false,
          explicacao: 'Errada. Ela deixa de fora I e II, que também estão corretas segundo o gabarito da prova.' },
        { letra: 'B', texto: 'I, III, IV e V, apenas.', correta: false,
          explicacao: 'Errada. Deixa de fora a II, que o gabarito da prova considera correta.' },
        { letra: 'C', texto: 'II, IV e V, apenas.', correta: false,
          explicacao: 'Errada. Deixa de fora I e III, que são corretas.' },
        { letra: 'D', texto: 'I e III, apenas.', correta: false,
          explicacao: 'Errada. Deixa de fora II, IV e V.' },
        { letra: 'E', texto: 'I, II, III, IV e V.', correta: true,
          explicacao: 'Correta (gabarito da prova). I: dados existentes em planilhas. III: entidade fraca depende de uma entidade proprietária. IV: definição de normalização. V: SQL é a linguagem usada no nível lógico. Observação: a II é imprecisa. Tabelas são criadas com CREATE TABLE; a chave estrangeira apenas referencia outra tabela. Vale confirmar esse item com o professor.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest 3 — Álgebra relacional (V/F)',
      destaque: true,
      enunciado: 'Considere a seguinte consulta SQL válida para determinado banco de dados relacional:',
      codigo: [
        '1. select p.nome, p.rg, p.cpf, p.data_nascimento',
        '2. from pessoas p, alunos a',
        '3. where p.ativo = true',
        '4. order by p.nome',
      ].join('\n'),
      pergunta: 'Com base na consulta e aplicando os conceitos da álgebra relacional, assinale V (verdadeiro) ou F (falso) em cada afirmativa.',
      afirmacoes: [
        '( ) A linha 1 indica a operação de projeção a ser realizada sobre as relações envolvidas.',
        '( ) A linha 4 indica a operação de agrupamento.',
        '( ) A linha 2 indica a operação de produto cartesiano.',
        '( ) A linha 3 indica a operação de seleção.',
      ],
      explicacoesAfirmacoes: [
        'Linha 1 (SELECT): projeção dos atributos. V.',
        'Linha 4 (ORDER BY): ordenação, não agrupamento. Agrupamento seria GROUP BY. F.',
        'Linha 2 (FROM com duas tabelas separadas por vírgula): produto cartesiano. V.',
        'Linha 3 (WHERE): seleção das linhas que satisfazem a condição. V.',
      ],
      pergunta2: 'A sequência correta é',
      alternativas: [
        { letra: 'A', texto: 'F-V-V-V', correta: false,
          explicacao: 'Errada. Marca a linha 1 como falsa (SELECT é projeção) e a linha 2 como verdadeira (é ordenação, não agrupamento).' },
        { letra: 'B', texto: 'V-F-V-V', correta: true,
          explicacao: 'Correta. Linha 1 = V (projeção); linha 4 = F (ordenação, não agrupamento); linha 2 = V (produto cartesiano); linha 3 = V (seleção).' },
        { letra: 'C', texto: 'F-F-V-F', correta: false,
          explicacao: 'Errada. Marca a linha 1 como falsa, mas ela é projeção (V).' },
        { letra: 'D', texto: 'F-F-F-F', correta: false,
          explicacao: 'Errada. Marca as linhas 1, 3 e 4 como falsas, mas elas são verdadeiras. Só a linha 2 é falsa.' },
        { letra: 'E', texto: 'V-V-F-F', correta: false,
          explicacao: 'Errada. Marca a linha 2 como verdadeira (é ordenação, não agrupamento) e a linha 3 como falsa (é produto cartesiano).' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest 4 — Diagrama ER (condomínio)',
      rosa: true,
      enunciado: 'Analise o diagrama Entidade Relacionamento abaixo.',
      figura: { src: IMG + 'Captura%20de%20tela%202026-12-13%20222256.png', alt: 'Diagrama ER: Condomínio (Endereço) 1 — Possui / Pertence — N Apartamento (Telefone)' },
      pergunta: 'Com base nesse diagrama, pode-se afirmar que',
      alternativas: [
        { letra: 'A', texto: 'apartamento é uma entidade forte.', correta: false,
          explicacao: 'Errada. Apartamento está em retângulo duplo, que indica entidade fraca.' },
        { letra: 'B', texto: 'o atributo endereço é derivado.', correta: false,
          explicacao: 'Errada. Endereço é um atributo comum (elipse simples). Atributo derivado seria representado por elipse tracejada.' },
        { letra: 'C', texto: 'um apartamento pertence a, no máximo, um condomínio.', correta: true,
          explicacao: 'Correta. A cardinalidade é 1 do lado Condomínio e N do lado Apartamento. Logo, cada apartamento se liga a no máximo um condomínio.' },
        { letra: 'D', texto: 'vários condomínios possuem, no mínimo, um apartamento.', correta: false,
          explicacao: 'Errada. O diagrama mostra a cardinalidade máxima, não a mínima. Não há como afirmar isso a partir dele.' },
        { letra: 'E', texto: 'o telefone é um atributo simples.', correta: false,
          explicacao: 'Errada. Telefone está em elipse dupla, que indica atributo multivalorado.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest 5 — Tabela de pessoas',
      enunciado: '[Trecho inicial do enunciado cortado na captura] …que podem ser traduzidas por relações dentro de um banco de dados, como no exemplo a seguir.',
      tabela: [
        ['Nome', 'CPF', 'Idade', 'Naturalidade'],
        ['Alice Silva', '123.456.789-10', '22', 'Distrito Federal'],
        ['Bruno Oliveira', '123.654.789-10', '57', 'Rio de Janeiro'],
        ['Caio Nogueira', '123.456.789-01', '43', 'Amazonas'],
      ],
      pergunta: 'Alternativas',
      alternativas: [
        { letra: 'A', texto: 'A tabela representa uma relação de 3 grau', correta: false,
          explicacao: 'Errada. O grau é o número de atributos. A tabela tem 4 colunas, então o grau é 4.' },
        { letra: 'B', texto: 'A tabela em questão pode ser representada pelo seguinte esquema relacional: Pessoa(Nome:string,CPF:string,Idade:integer,Naturalidade:string).', correta: true,
          explicacao: 'Correta. Cada coluna vira um atributo com tipo compatível com os valores (texto, inteiro e texto).' },
        { letra: 'C', texto: 'O Uso do nome como chave primária é uma boa prática.', correta: false,
          explicacao: 'Errada. Nomes podem se repetir, então não identificam uma pessoa com segurança. Use um identificador único, como o CPF.' },
        { letra: 'D', texto: 'O terceiro atributo da segunda tupla possui valor 123.456.789-01', correta: false,
          explicacao: 'Errada. A segunda tupla é Bruno Oliveira, cujo terceiro atributo é a Idade (57). O valor 123.456.789-01 é o CPF de Caio, que está na terceira tupla.' },
        { letra: 'E', texto: 'CPF é uma chave primária por isso ele pode estar repetido.', correta: false,
          explicacao: 'Errada. Chave primária não pode ter valores repetidos nem nulos. Por isso, o CPF só pode ser chave se for único.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest 6 — Diagrama ER (empresa)',
      enunciado: 'Com base no esquema de entidade-relacionamento (ER) para o banco de dados de uma empresa, conforme apresentada a figura, assinale a alternativa correta.',
      figura: { src: IMG + 'Captura%20de%20tela%202026-12-13%20222339.png', alt: 'Esquema ER do banco de dados de uma empresa (Elmasri & Navathe)' },
      alternativas: [
        { letra: 'A', texto: 'Cada elemento da entidade PROJETO pode estar ligado a N elementos de FUNCIONARIO.', correta: false,
          explicacao: 'Atenção: é ambígua. TRABALHA_PARA é M:N na figura, então essa leitura também aparece nela. A prova gabaritou D. Vale confirmar com o professor.' },
        { letra: 'B', texto: 'A chave primária da entidade DEPARTAMENTO é Numero_funcionarios.', correta: false,
          explicacao: 'Errada. A chave é Numero (sublinhado). Numero_funcionarios é um atributo do relacionamento, não a chave.' },
        { letra: 'C', texto: 'Cada funcionário possui N supervisores.', correta: false,
          explicacao: 'Errada. Em SUPERVISAO, o lado Supervisor é 1 e o lado Supervisionado é N. Cada funcionário tem no máximo um supervisor.' },
        { letra: 'D', texto: 'O atributo Localizacoes da entidade DEPARTAMENTO pode assumir mais de um valor ao mesmo tempo.', correta: true,
          explicacao: 'Correta (gabarito da prova). Localizacoes está em elipse dupla, que indica atributo multivalorado.' },
        { letra: 'E', texto: 'A entidade FUNCIONARIO possui oito atributos.', correta: false,
          explicacao: 'Errada. Contando na figura, FUNCIONARIO tem 9 atributos (Pnome, Minicial, Unome, Datanasc, Nome, Endereco, Salario, Sexo, Cpf). Confira na imagem.' },
      ],
    },

    /* ---------------- QUIZ ---------------- */
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 7',
      enunciado: 'Para armazenar o CPF 012.345.678-90 preservando o zero inicial, qual tipo é mais apropriado?',
      alternativas: [
        { letra: 'A', texto: 'INTEGER', correta: false, explicacao: 'Errada. INTEGER descarta o zero à esquerda.' },
        { letra: 'B', texto: 'BOOLEAN', correta: false, explicacao: 'Errada. BOOLEAN guarda só verdadeiro ou falso.' },
        { letra: 'C', texto: 'VARCHAR', correta: true, explicacao: 'Correta. VARCHAR guarda texto e preserva o zero inicial.' },
        { letra: 'D', texto: 'FLOAT', correta: false, explicacao: 'Errada. FLOAT é numérico com ponto flutuante e perde o zero à esquerda.' },
        { letra: 'E', texto: 'DECIMAL', correta: false, explicacao: 'Errada. DECIMAL é numérico e também perde o zero à esquerda.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 8',
      enunciado: 'Uma chave estrangeira serve principalmente para:',
      alternativas: [
        { letra: 'A', texto: 'Ordenar nomes', correta: false, explicacao: 'Errada. Ordenação é feita com ORDER BY.' },
        { letra: 'B', texto: 'Relacionar registros de tabelas diferentes', correta: true, explicacao: 'Correta. A chave estrangeira referencia a chave primária de outra tabela.' },
        { letra: 'C', texto: 'Contar linhas', correta: false, explicacao: 'Errada. Contagem é feita com COUNT.' },
        { letra: 'D', texto: 'Armazenar somente datas', correta: false, explicacao: 'Errada. Chave estrangeira não tem relação com tipo de dado.' },
        { letra: 'E', texto: 'Apagar tabelas', correta: false, explicacao: 'Errada. Apagar tabelas é feito com DROP.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 9',
      enunciado: 'O número 105 usado como identificador de aluno pode ser armazenado em INTEGER?',
      alternativas: [
        { letra: 'A', texto: 'Não, porque identificadores nunca usam INTEGER', correta: false, explicacao: 'Errada. Identificadores numéricos usam INTEGER com frequência.' },
        { letra: 'B', texto: 'Sim, mesmo sem cálculos', correta: true, explicacao: 'Correta. Um identificador é apenas um número. Não precisa de cálculos.' },
        { letra: 'C', texto: 'Só se tiver casas decimais', correta: false, explicacao: 'Errada. 105 é inteiro; não precisa de casas decimais.' },
        { letra: 'D', texto: 'Só se incluir hífen', correta: false, explicacao: 'Errada. Hífen não é exigido, e um valor com hífen nem seria INTEGER.' },
        { letra: 'E', texto: 'Não, porque todo ID é texto', correta: false, explicacao: 'Errada. IDs podem ser numéricos.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 10',
      enunciado: 'Em SQL, qual comando altera a estrutura de uma tabela existente?',
      alternativas: [
        { letra: 'A', texto: 'INSERT', correta: false, explicacao: 'Errada. INSERT adiciona linhas.' },
        { letra: 'B', texto: 'UPDATE', correta: false, explicacao: 'Errada. UPDATE altera valores de linhas, não a estrutura.' },
        { letra: 'C', texto: 'ALTER', correta: true, explicacao: 'Correta. ALTER TABLE adiciona, remove ou altera colunas e restrições.' },
        { letra: 'D', texto: 'SELECT', correta: false, explicacao: 'Errada. SELECT apenas consulta dados.' },
        { letra: 'E', texto: 'DELETE', correta: false, explicacao: 'Errada. DELETE remove linhas, não estrutura.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 11',
      enunciado: 'Qual cláusula é usada para agrupar resultados?',
      alternativas: [
        { letra: 'A', texto: 'ORDER BY', correta: false, explicacao: 'Errada. ORDER BY ordena o resultado.' },
        { letra: 'B', texto: 'GROUP BY', correta: true, explicacao: 'Correta. GROUP BY agrupa linhas com o mesmo valor.' },
        { letra: 'C', texto: 'WHERE', correta: false, explicacao: 'Errada. WHERE filtra linhas antes do agrupamento.' },
        { letra: 'D', texto: 'DROP', correta: false, explicacao: 'Errada. DROP remove objetos do banco.' },
        { letra: 'E', texto: 'INSERT', correta: false, explicacao: 'Errada. INSERT insere linhas.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 12',
      enunciado: 'Atributo que apresenta várias localizações para um mesmo departamento é:',
      alternativas: [
        { letra: 'A', texto: 'Simples', correta: false, explicacao: 'Errada. Atributo simples guarda um único valor.' },
        { letra: 'B', texto: 'Derivado', correta: false, explicacao: 'Errada. Derivado é calculado a partir de outro atributo.' },
        { letra: 'C', texto: 'Multivalorado', correta: true, explicacao: 'Correta. Atributo multivalorado admite vários valores para a mesma entidade.' },
        { letra: 'D', texto: 'Obrigatoriamente chave primária', correta: false, explicacao: 'Errada. Atributo multivalorado não é chave primária.' },
        { letra: 'E', texto: 'Numérico', correta: false, explicacao: 'Errada. Numérico é tipo de dado, não característica de vários valores.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 13',
      enunciado: 'Uma entidade fraca normalmente:',
      alternativas: [
        { letra: 'A', texto: 'Independe de qualquer outra entidade', correta: false, explicacao: 'Errada. Entidade fraca depende de uma entidade proprietária.' },
        { letra: 'B', texto: 'Depende de uma entidade proprietária', correta: true, explicacao: 'Correta. Ela só existe em relação a uma entidade proprietária (forte).' },
        { letra: 'C', texto: 'É sempre multivalorada', correta: false, explicacao: 'Errada. Multivalorado é um tipo de atributo, não de entidade.' },
        { letra: 'D', texto: 'Não possui atributos', correta: false, explicacao: 'Errada. Entidade fraca pode ter atributos.' },
        { letra: 'E', texto: 'É um comando SQL', correta: false, explicacao: 'Errada. Entidade é conceito de modelagem ER, não comando SQL.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 14',
      enunciado: 'A 1FN visa principalmente:',
      alternativas: [
        { letra: 'A', texto: 'Valores atômicos', correta: true, explicacao: 'Correta. A 1FN exige que cada campo tenha um único valor atômico.' },
        { letra: 'B', texto: 'Retirar todas as tabelas', correta: false, explicacao: 'Errada. Normalização reorganiza tabelas, não as elimina.' },
        { letra: 'C', texto: 'Obrigar chaves estrangeiras em todas as colunas', correta: false, explicacao: 'Errada. Chaves estrangeiras não são exigidas em todas as colunas.' },
        { letra: 'D', texto: 'Eliminar todo atributo numérico', correta: false, explicacao: 'Errada. Atributos numéricos continuam válidos.' },
        { letra: 'E', texto: 'Ordenar pela chave', correta: false, explicacao: 'Errada. Ordenação não é objetivo da normalização.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 15',
      enunciado: 'A 2FN elimina principalmente:',
      alternativas: [
        { letra: 'A', texto: 'Dependências parciais de chave composta', correta: true, explicacao: 'Correta. A 2FN remove atributos que dependem só de parte de uma chave composta.' },
        { letra: 'B', texto: 'Cláusulas ORDER BY', correta: false, explicacao: 'Errada. ORDER BY não é alvo da normalização.' },
        { letra: 'C', texto: 'Valores inteiros', correta: false, explicacao: 'Errada. Valores inteiros não são problema de normalização.' },
        { letra: 'D', texto: 'Tabelas de clientes', correta: false, explicacao: 'Errada. Tabelas de clientes podem existir normalmente.' },
        { letra: 'E', texto: 'Todas as chaves', correta: false, explicacao: 'Errada. Chaves são necessárias; a normalização não as elimina.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 16',
      enunciado: 'A 3FN combate principalmente:',
      alternativas: [
        { letra: 'A', texto: 'Dependências transitivas', correta: true, explicacao: 'Correta. A 3FN remove dependências em que um atributo não chave depende de outro atributo não chave.' },
        { letra: 'B', texto: 'Uso de SELECT', correta: false, explicacao: 'Errada. SELECT é comando de consulta.' },
        { letra: 'C', texto: 'Dados atômicos', correta: false, explicacao: 'Errada. Dados atômicos são o objetivo da 1FN.' },
        { letra: 'D', texto: 'Criação de tabelas', correta: false, explicacao: 'Errada. Criar tabelas faz parte do DDL.' },
        { letra: 'E', texto: 'Produto cartesiano', correta: false, explicacao: 'Errada. Produto cartesiano é operação de álgebra relacional.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 17',
      enunciado: 'A condição principal da FNBC é:',
      alternativas: [
        { letra: 'A', texto: 'Toda tabela ter um CPF', correta: false, explicacao: 'Errada. A FNBC não trata de CPF.' },
        { letra: 'B', texto: 'Todo determinante ser uma superchave', correta: true, explicacao: 'Correta. Na FNBC, todo determinante de dependência funcional é superchave.' },
        { letra: 'C', texto: 'Todos os atributos serem INTEGER', correta: false, explicacao: 'Errada. Tipo de dado não é condição da FNBC.' },
        { letra: 'D', texto: 'Todo pedido ter só um produto', correta: false, explicacao: 'Errada. Isso é uma regra de negócio, não a condição da FNBC.' },
        { letra: 'E', texto: 'Toda consulta usar JOIN', correta: false, explicacao: 'Errada. JOIN não é exigência da FNBC.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 18',
      enunciado: 'Em uma consulta SQL, a cláusula WHERE é associada à operação de:',
      alternativas: [
        { letra: 'A', texto: 'Projeção', correta: false, explicacao: 'Errada. Projeção escolhe colunas, no SELECT.' },
        { letra: 'B', texto: 'Ordenação', correta: false, explicacao: 'Errada. Ordenação é ORDER BY.' },
        { letra: 'C', texto: 'Seleção', correta: true, explicacao: 'Correta. WHERE seleciona as linhas que atendem à condição.' },
        { letra: 'D', texto: 'Agrupamento', correta: false, explicacao: 'Errada. Agrupamento é GROUP BY.' },
        { letra: 'E', texto: 'Exclusão da tabela', correta: false, explicacao: 'Errada. Exclusão de tabela é DROP.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 19',
      enunciado: 'Quando uma consulta lista apenas nome e CPF de uma tabela com muitas colunas, isso corresponde à:',
      alternativas: [
        { letra: 'A', texto: 'Projeção', correta: true, explicacao: 'Correta. Escolher colunas é projeção.' },
        { letra: 'B', texto: 'União', correta: false, explicacao: 'Errada. União combina linhas de duas relações.' },
        { letra: 'C', texto: 'Normalização', correta: false, explicacao: 'Errada. Normalização é processo de modelagem.' },
        { letra: 'D', texto: 'Exclusão', correta: false, explicacao: 'Errada. Exclusão remove linhas.' },
        { letra: 'E', texto: 'Cardinalidade', correta: false, explicacao: 'Errada. Cardinalidade é a quantidade de relacionamentos entre entidades.' },
      ],
    },
    {
      grupo: 'QUIZ',
      titulo: 'Quest - 20',
      enunciado: 'Uma associação em que um condomínio pode ter vários apartamentos e cada apartamento pertence a um condomínio é:',
      alternativas: [
        { letra: 'A', texto: 'N:N', correta: false, explicacao: 'Errada. N:N significaria que um apartamento poderia pertencer a vários condomínios.' },
        { letra: 'B', texto: '1:N', correta: true, explicacao: 'Correta. Um condomínio tem vários apartamentos, e cada apartamento tem um condomínio.' },
        { letra: 'C', texto: '1:1', correta: false, explicacao: 'Errada. 1:1 limitaria a um apartamento por condomínio.' },
        { letra: 'D', texto: 'N:N obrigatória', correta: false, explicacao: 'Errada. Não existe essa classificação; a relação é 1:N.' },
        { letra: 'E', texto: 'Nenhuma', correta: false, explicacao: 'Errada. A relação é 1:N.' },
      ],
    },
  ];

  const main = document.getElementById('questoes');
  const placar = document.getElementById('placar');
  const botaoReiniciar = document.getElementById('reiniciar');
  let acertos = 0;
  let respondidas = 0;

  const el = (tag, attrs = {}, texto) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (texto !== undefined) node.textContent = texto;
    return node;
  };

  const atualizarPlacar = () => {
    placar.textContent = `Acertos: ${acertos} de ${respondidas} respondidas (total ${QUESTOES.length})`;
  };

  const renderQuestao = (q, indice) => {
    const card = el('article', { class: ['q-card', q.destaque && 'destaque', q.rosa && 'rosa'].filter(Boolean).join(' '), 'data-grupo': q.grupo });
    card.appendChild(el('p', { class: 'q-grupo' }, q.grupo));
    card.appendChild(el('h2', { class: 'q-titulo' }, q.titulo));

    if (q.enunciado) card.appendChild(el('p', { class: 'q-enunciado' }, q.enunciado));
    if (q.codigo) card.appendChild(el('pre', { class: 'q-codigo' }, q.codigo));
    if (q.figura) {
      const det = el('details', { class: 'q-figura' });
      det.appendChild(el('summary', {}, 'Ver figura da prova'));
      det.appendChild(el('img', { src: q.figura.src, alt: q.figura.alt, loading: 'lazy' }));
      card.appendChild(det);
    }
    if (q.tabela) {
      const tabela = el('table', { class: 'q-tabela' });
      q.tabela.forEach((linha, i) => {
        const tr = el('tr');
        linha.forEach((c) => tr.appendChild(el(i === 0 ? 'th' : 'td', {}, c)));
        tabela.appendChild(tr);
      });
      card.appendChild(tabela);
    }
    if (q.afirmacoes) {
      const ul = el('ul', { class: 'q-afirmacoes' });
      q.afirmacoes.forEach((a) => ul.appendChild(el('li', {}, a)));
      card.appendChild(ul);
    }
    if (q.pergunta) card.appendChild(el('p', { class: 'q-pergunta' }, q.pergunta));
    if (q.pergunta2) card.appendChild(el('p', { class: 'q-pergunta' }, q.pergunta2));

    const lista = el('div', { class: 'q-opcoes', role: 'group', 'aria-label': `Alternativas de ${q.titulo}` });
    const feedback = el('div', { class: 'q-feedback', 'aria-live': 'polite', hidden: '' });
    let respondida = false;

    q.alternativas.forEach((alt) => {
      const btn = el('button', { type: 'button', class: 'q-opcao', 'data-correta': String(alt.correta) });
      btn.appendChild(el('span', { class: 'q-letra' }, alt.letra + ')'));
      btn.appendChild(el('span', { class: 'q-texto' }, alt.texto));

      btn.addEventListener('click', () => {
        if (respondida) return;
        respondida = true;
        respondidas += 1;
        if (alt.correta) acertos += 1;
        atualizarPlacar();

        lista.querySelectorAll('.q-opcao').forEach((b) => {
          b.disabled = true;
          if (b.dataset.correta === 'true') b.classList.add('certa');
        });
        if (!alt.correta) btn.classList.add('errada');
        btn.setAttribute('aria-pressed', 'true');

        const gabarito = q.alternativas.find((a) => a.correta);
        feedback.hidden = false;
        feedback.className = `q-feedback ${alt.correta ? 'ok' : 'nok'}`;
        feedback.replaceChildren(
          el('strong', {}, alt.correta ? 'Você acertou!' : `Você errou. Resposta: ${gabarito.letra}) ${gabarito.texto}`),
          el('p', {}, alt.explicacao),
        );
      });
      lista.appendChild(btn);
    });

    card.appendChild(lista);
    card.appendChild(feedback);
    main.appendChild(card);
    return indice;
  };

  const renderTudo = () => {
    main.replaceChildren();
    acertos = 0;
    respondidas = 0;
    QUESTOES.forEach(renderQuestao);
    atualizarPlacar();
  };

  botaoReiniciar.addEventListener('click', renderTudo);
  renderTudo();
})();
