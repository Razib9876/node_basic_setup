// // getting-started.js
// import mongoose from 'mongoose';
// import express from 'express';
// import config from './app/config/index.js';

// const app = express();

// async function main() {
//   await mongoose.connect(config.database_url as string);

//   app.listen(config.port, () => {
//       console.log(`Example app listening on port ${process.env.PORT}`)
//     })
// }

// getting-started.ts
import mongoose from 'mongoose';
import config from './app/config/index.js';
import app from './app.js';

async function main() {
  try {
    // Connect to MongoDB
    await mongoose.connect(config.database_url as string);
    console.log('MongoDB connected');

    // Start the Express server
    app.listen(config.port, () => {
      console.log(`Example app listening on port ${config.port}`);
    });
  } catch (error) {
    console.error('Failed to start the server or connect to DB:', error);
    process.exit(1); // Exit the process with failure
  }
}

// Call main
main();
