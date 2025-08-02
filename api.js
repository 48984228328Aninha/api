import express from 'express';

import pkg from '@prisma/client';
const { PrismaClient } = pkg;
const prisma = new PrismaClient();

const app = express();

app.use(express.json())

const users = []


app.put('/usuarios', async (req, res) => {
    console.log('req.body:', req.body);
    await prisma.user.update({
  

        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age,
            password: req.body.password
        }
    });
    res.status(201).json(req.body);
});


app.get('/usuarios', async (req, res) => {
    
    const users = await prisma.user.findMany()
    
    res.status(200).json(users);
});

app.listen(3000)

/*
Rotas precisam de:

1. Tipo de rota: GET, POST, PUT, DELETE, PATCH
2. Endereço
*/ //ar8405710
//48984228328

/*
Criar uma API de usuários

-Criar um usuário
-Listar todos os usuários
-Editar um usuário
-Deletar um usuário

*/

