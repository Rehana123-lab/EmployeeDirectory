const { MongoClient } = require('mongodb');
require('dotenv').config();

const client = new MongoClient(process.env.MONGO_URI);

async function connect() {
  await client.connect();
  const db = client.db('Employee'); // DB name same as your URI
  return { db, client };
}

module.exports = { connect };
