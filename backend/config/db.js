// const { MongoClient, ServerApiVersion } = require('mongodb');
// const uri = process.env.ConnectionString;

// // Create a MongoClient with a MongoClientOptions object to set the Stable API version
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     // Connect the client to the server	(optional starting in v4.7)
//     await client.connect();
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);
// module.export =run

require('dotenv').config();
const mongooseClient = require('mongoose');


const uri = 'mongodb+srv://harikrishnanvedha_db_user:qB89Rn1XLaYhyu74@cluster0.gxrah2k.mongodb.net/?iBosonInventory=Cluster0';

const connectDb= async ()=>{
    try {
        console.log('process.env.ConnectionString',uri);
        
         await mongooseClient.connect(uri,{

    })
    console.log('Database is connected')

    } catch (error) {
        console.error('Error connecting to db',error);
        process.exit(1)
    }
   
}
module.exports = connectDb

