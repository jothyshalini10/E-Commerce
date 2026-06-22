// mongo_test.js
// Simple Node script to test connection to a MongoDB Atlas cluster.
// Usage:
// 1) Create a .env file in this folder with either a full MONGODB_URI or these vars:
//    MONGODB_USER=shalinijothy27_user
//    MONGODB_PASS=<your_password>   <-- replace with your Atlas user's password (URL-encode if needed)
//    MONGODB_CLUSTER=cluster0.9z7ydfa.mongodb.net
// 2) Or set environment variables before running:
//    PowerShell: $env:MONGODB_PASS = 'yourP@ssw0rd'; node mongo_test.js
//    CMD: set MONGODB_PASS=yourP@ssw0rd && node mongo_test.js
// 3) This script prefers MONGODB_URI if present, otherwise it builds a URI from the other vars.

const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config(); // loads .env if present

// Read values from environment (safer than hardcoding credentials)
const user = process.env.MONGODB_USER || 'shalinijothy27_user';
const password = process.env.MONGODB_PASS || '<db_password>'; // Replace with your password or set env var
const clusterHost = process.env.MONGODB_CLUSTER || 'cluster0.9z7ydfa.mongodb.net';

// If you already have a full connection string, set MONGODB_URI in your env/.env and it will be used.
const envUri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();

// Ensure password is URL-encoded to safely include special characters
const encodedPassword = encodeURIComponent(password);

const uri = envUri || `mongodb+srv://${user}:${encodedPassword}@${clusterHost}/?appName=Cluster0`;

/*
 Notes / Comments:
 - Replace <db_password> with the Atlas user's password for `shalinijothy27_user`.
 - If the password contains characters like % / : @ ? #, make sure it's URL-encoded.
   encodeURIComponent() is used above to handle this when building the URI from env vars.
 - For production, avoid committing credentials to source control. Use environment variables or a secrets manager.
 - If your Atlas cluster requires specific SRV options or a default auth DB, include them in MONGODB_URI.
 - This script uses the Stable API version v1 with strict and deprecationErrors enabled.
*/

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server (optional starting in v4.7)
    console.log('Connecting to MongoDB with URI:', envUri ? '[from MONGODB_URI]' : uri.replace(/:[^:@]+@/, ':*****@'));
    await client.connect();

    // Send a ping to confirm a successful connection
    await client.db('admin').command({ ping: 1 });
    console.log('Pinged your deployment. You successfully connected to MongoDB!');
  } catch (err) {
    console.error('Connection failed:', err.message);
    // For debugging, you can uncomment the next line to see full error
    // console.error(err);
  } finally {
    // Ensures that the client will close when you finish/error
    try {
      await client.close();
    } catch (_) {}
  }
}

run().catch((err) => {
  console.error('Unexpected error:', err);
  process.exit(1);
});
