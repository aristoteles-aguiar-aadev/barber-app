require('dotenv').config();

const app = require('./express');
const { connectToDatabase } = require('./src/database/connect');

const PORT = process.env.PORT || 8080;

async function startServer() {
    try {
        await connectToDatabase();

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Erro ao iniciar aplicação:', error);
        process.exit(1);
    }
}

startServer();