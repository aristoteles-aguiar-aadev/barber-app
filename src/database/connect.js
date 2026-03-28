const { MongoClient } = require('mongodb');

let client;
let db;

async function connectToDatabase() {
    const rawUsername = process.env.MONGODB_USERNAME;
    const rawPassword = process.env.MONGODB_PASSWORD;
    const cluster = process.env.MONGODB_CLUSTER;
    const databaseName = process.env.MONGODB_DATABASE || 'barber_saas';
    const authSource = process.env.MONGODB_AUTH_SOURCE || 'admin';

    if (!rawUsername) throw new Error('MONGODB_USERNAME não foi carregado');
    if (!rawPassword) throw new Error('MONGODB_PASSWORD não foi carregado');
    if (!cluster) throw new Error('MONGODB_CLUSTER não foi carregado');

    const username = encodeURIComponent(rawUsername);
    const password = encodeURIComponent(rawPassword);

    const uri = `mongodb+srv://${username}:${password}@${cluster}/${databaseName}?retryWrites=true&w=majority&authSource=${authSource}`;

    client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 10000
    });

    await client.connect();
    db = client.db(databaseName);

    console.log('MongoDB conectado com sucesso');
}

function getDb() {
    if (!db) {
        throw new Error('Banco de dados ainda não foi conectado');
    }

    return db;
}

module.exports = {
    connectToDatabase,
    getDb
};