/* const express = require('express');
const UserModel = require('./models/user.model');

const app = express();

app.use(express.json());

app.get('/home', (req, res) => {
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send('<h1>Hello World!</h1>');
});

app.get('/users', async (req, res) => {
    try {
        const users = await UserModel.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.post('/users', async (req, res) => {
    try {
        const user = await UserModel.create(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.patch('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const user = await UserModel.findByIdAndUpdate(
            id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        res.status(200).json(user);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

app.delete('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const user = await UserModel.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ message: 'Usuário não encontrado' });
        }

        res.status(200).json({
            message: 'Usuário removido com sucesso',
            user
        });
    } catch (error) {
        res.status(500).send(error.message);
    }
});


const port = 8080;
app.listen(port, () => {
    console.log(`Rodando com Express na porta ${port}`);
});
 */

const express = require('express');
const { ObjectId } = require('mongodb');
const { getDb } = require('./src/database/connect');

const app = express();

app.use(express.json());

/* API rodando com sucesso */
app.get('/', (req, res) => {
    res.send('API rodando com sucesso');
});

/* API lista os Users no JSON */
app.get('/users', async (req, res) => {
    try {
        const db = getDb();
        const usersCollection = db.collection('users');

        const users = await usersCollection.find().toArray();

        return res.status(200).json(users);
    } catch (error) {
        console.error('Erro ao listar usuários:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

/* API cria novos Users no MongoDB */
app.post('/users', async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({
                message: 'Todos os campos são obrigatórios'
            });
        }

        const db = getDb();
        const usersCollection = db.collection('users');

        const userAlreadyExists = await usersCollection.findOne({ email });

        if (userAlreadyExists) {
            return res.status(409).json({
                message: 'Já existe um usuário com esse e-mail'
            });
        }

        const user = {
            firstName,
            lastName,
            email,
            password,
            createdAt: new Date()
        };

        const result = await usersCollection.insertOne(user);

        return res.status(201).json({
            message: 'Usuário criado com sucesso',
            user: {
                _id: result.insertedId,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                password: user.password,
                createdAt: user.createdAt
            }
        });
    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

/* API altera Users no MongoDB */
app.patch('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID inválido'
            });
        }

        const db = getDb();
        const usersCollection = db.collection('users');

        const existingUser = await usersCollection.findOne({
            _id: new ObjectId(id)
        });

        if (!existingUser) {
            return res.status(404).json({
                message: 'Usuário não encontrado'
            });
        }

        const updateData = { ...req.body };
        delete updateData._id;

        await usersCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );

        const updatedUser = await usersCollection.findOne({
            _id: new ObjectId(id)
        });

        return res.status(200).json({
            message: 'Usuário atualizado com sucesso',
            user: updatedUser
        });
    } catch (error) {
        console.error('Erro ao atualizar usuário:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

/* API deleta Users no MongoDB */
app.delete('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                message: 'ID inválido'
            });
        }

        const db = getDb();
        const usersCollection = db.collection('users');

        const existingUser = await usersCollection.findOne({
            _id: new ObjectId(id)
        });

        if (!existingUser) {
            return res.status(404).json({
                message: 'Usuário não encontrado'
            });
        }

        await usersCollection.deleteOne({
            _id: new ObjectId(id)
        });

        return res.status(200).json({
            message: 'Usuário removido com sucesso',
            user: existingUser
        });
    } catch (error) {
        console.error('Erro ao remover usuário:', error);
        return res.status(500).json({
            message: 'Erro interno do servidor',
            error: error.message
        });
    }
});

module.exports = app;