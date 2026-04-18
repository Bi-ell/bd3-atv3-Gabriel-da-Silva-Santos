// Seleciona o banco de dados
use("BD3-NoSQL-AtlasMongoDB");

// Ação a
db['bd3-nosql-atv1'].insertMany([
    {
        "cod_aluno": 1,
        "cod_turma": 300,
        "nome": "Paulo Henrique Silva",
        "cpf": "11223344556",
        "rg": "112233445",
        "telefone_aluno": "11998887766",
        "telefone_responsavel": "11997776655",
        "email": "paulo.silva@email.com",
        "data_nascimento": "2005-10-08"
    },
    {
        "cod_aluno": 2,
        "cod_turma": 300,
        "nome": "Mariana Souza",
        "cpf": "23456789012",
        "rg": "234567890",
        "telefone_aluno": "11988887776",
        "telefone_responsavel": "11977776665",
        "email": "mariana.souza@email.com",
        "data_nascimento": "2006-03-22"
    },
    {
        "cod_aluno": 3,
        "cod_turma": 300,
        "nome": "Lucas Almeida",
        "cpf": "34567890123",
        "rg": "345678901",
        "telefone_aluno": "11988887775",
        "telefone_responsavel": "11977776664",
        "email": "lucas.almeida@email.com",
        "data_nascimento": "2005-11-10"
    },
    {
        "cod_aluno": 4,
        "cod_turma": 300,
        "nome": "Beatriz Santos",
        "cpf": "45678901234",
        "rg": "456789012",
        "telefone_aluno": "11988887774",
        "telefone_responsavel": "11977776663",
        "email": "beatriz.santos@email.com",
        "data_nascimento": "2006-01-05"
    },
    {
        "cod_aluno": 5,
        "cod_turma": 300,
        "nome": "Gabriel Oliveira",
        "cpf": "56789012345",
        "rg": "567890123",
        "telefone_aluno": "11988887773",
        "telefone_responsavel": "11977776662",
        "email": "gabriel.oliveira@email.com",
        "data_nascimento": "2005-07-18"
    },
    {
        "cod_aluno": 6,
        "cod_turma": 300,
        "nome": "Ana Clara Lima",
        "cpf": "67890123456",
        "rg": "678901234",
        "telefone_aluno": "11988887772",
        "telefone_responsavel": "11977776661",
        "email": "ana.lima@email.com",
        "data_nascimento": "2006-09-12"
    },
    {
        "cod_aluno": 7,
        "cod_turma": 300,
        "nome": "Pedro Henrique Costa",
        "cpf": "78901234567",
        "rg": "789012345",
        "telefone_aluno": "11988887771",
        "telefone_responsavel": "11977776660",
        "email": "pedro.costa@email.com",
        "data_nascimento": "2005-12-02"
    },
    {
        "cod_aluno": 8,
        "cod_turma": 300,
        "nome": "Larissa Martins",
        "cpf": "89012345678",
        "rg": "890123456",
        "telefone_aluno": "11988887770",
        "telefone_responsavel": "11977776659",
        "email": "larissa.martins@email.com",
        "data_nascimento": "2006-04-30"
    },
    {
        "cod_aluno": 9,
        "cod_turma": 300,
        "nome": "Rafael Gomes",
        "cpf": "90123456789",
        "rg": "901234567",
        "telefone_aluno": "11988887769",
        "telefone_responsavel": "11977776658",
        "email": "rafael.gomes@email.com",
        "data_nascimento": "2005-08-25"
    },
    {
        "cod_aluno": 10,
        "cod_turma": 300,
        "nome": "Juliana Rocha",
        "cpf": "01234567890",
        "rg": "012345678",
        "telefone_aluno": "11988887768",
        "telefone_responsavel": "11977776657",
        "email": "juliana.rocha@email.com",
        "data_nascimento": "2006-02-14"
    }
]);         

// // Ação b
db["bd3-nosql-atv1"].find();

// Ação c
db["bd3-nosql-atv1"].find(
  {cpf: '11223344556'},
  {cod_aluno: 0}
);

// // Ação d
db["bd3-nosql-atv1"].updateOne(
  {cpf: '11223344556'},
  {$set: {nome: 'Jorge de Pitayas'}}
);

// // Ação e
db["bd3-nosql-atv1"].updateOne(
  {rg: '112233445'},
  {$set: {telefone_aluno: '11952941234'}}
);

// // Ação f
db["bd3-nosql-atv1"].deleteOne(
  {rg: '234567890'}
);

// // Ação g
db["bd3-nosql-atv1"].deleteOne(
  {cpf: '34567890123'}
);