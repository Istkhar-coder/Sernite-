const mongoose = require('mongoose');
const app = require('./app');
const { port } = require('./config/env');

async function startServer() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB successfully connected.');
  app.listen(port, () => {
    console.log(`Sernite API listening on port ${port}.`);
  });
}

startServer().catch((error) => {
  console.error('Unable to start the Sernite API:', error);
  process.exitCode = 1;
});


// npm run create-admin