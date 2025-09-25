const express=require("express")
const cors=require("cors")
const jwt=require('jsonwebtoken');
const  bcrypt=require('bcryptjs');

const app=express()
const port=7000

const users = [];  // To store no of users

const secretKey = 'your--key';

app.use(cors())
app.use(express.json())

// Register route
app.post('/register',async(req,res)=>{
    const {username,password}=req.body;
    const hashedPassword= await bcrypt.hash(password,10);
    users.push({username,password:hashedPassword});
    res.sendStatus(201);
    console.log("User registered Successfully")
})

// Login route
app.post('/login',async(req,res)=>{
    const {username,password}=req.body;
    const user=users.find((us)=>us.username===username)
    if(user){
       const isValiduser=await bcrypt.compare(password,user.password,);
       if(isValiduser){
            const token=await jwt.sign({username},secretKey,{expiresIn:'1hr'})
            res.json({ token });
            console.log("login Successfully");
       }else{
            res.status(401).json({message:'Invalid Credential,since Password Does not match'})
       }

    }else{
      res.status(401).json({message:'Invalid Credential,since User Not Found,SignUp to Login plz'})
    }
})


const { MongoClient, ServerApiVersion,ObjectId } = require('mongodb');
const uri = "mongodb+srv://muthukumarhemalatha4:test@cluster0.gievyuw.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

   const feedbackcollection=client.db("color").collection("feedback")

    app.post("/uploadfeedback",async(req,res)=>{
      const data=req.body
      const result=await feedbackcollection.insertOne(data)
      res.send(result)
    })

     app.get("/getallFeed",async(req,res)=>{
      const data=feedbackcollection.find();
      const array=await data.toArray()
      res.send(array) 
    })
     app.get("/getonefeedback/:id", async(req,res)=>{
      const id=req.params.id
      const ob={_id:new ObjectId(id)}
      const data=await feedbackcollection.findOne(ob)
      res.send(data)
    })


      app.delete("/deletefeed/:id",async(req,res)=>{
      const id=req.params.id 
      const ob={_id:new ObjectId(id)}
      const data= await feedbackcollection.deleteOne(ob)
      res.send(data)
    })
     app.patch("/editFeedback/:id", async(req,res)=>{
        const id=req.params.id

        const ob={_id:new ObjectId(id)}

         const editdata=req.body
         const updatedata={
            $set:{
             ...editdata
            }
         }
      const apposion={upsert:true}
       const result=await feedbackcollection.updateOne(ob,updatedata,apposion)
       res.send(result)
    })





    const colorcollection=client.db("color").collection("sample")

    app.post("/upload",async(req,res)=>{
      const data=req.body
      const result=await colorcollection.insertOne(data)
      res.send(result)
    })

    app.get("/getall",async(req,res)=>{
      const data=colorcollection.find();
      const array=await data.toArray()
      res.send(array) 
    })
    app.get("/getoneupload/:id", async(req,res)=>{
      const id=req.params.id
      const ob={_id:new ObjectId(id)}
      const data=await colorcollection.findOne(ob)
      res.send(data)
    })

    app.delete("/delete/:id",async(req,res)=>{
      const id=req.params.id 
      const ob={_id:new ObjectId(id)}
      const data= await colorcollection.deleteOne(ob)
      res.send(data)
    })

    app.patch("/editupload/:id", async(req,res)=>{
        const id=req.params.id

        const ob={_id:new ObjectId(id)}

         const editdata=req.body
         const updatedata={
            $set:{
             ...editdata
            }
         }

       const result=await colorcollection.updateOne(ob,updatedata)
       res.send(result)
    })







    const addresscollection=client.db("color").collection("firstaddress")

   app.post("/uploadaddress",async(req,res)=>{
      const data=req.body;
      const resuolt=await addresscollection.insertOne(data)
      res.send(resuolt)
   })
   app.get("/getalladdress",async(req,res)=>{
     const d=addresscollection.find()
     const result=await d.toArray()
     res.send(result)
   }) 
   app.get("/getaddressone/:id",async(req,res)=>{
     const id=req.params.id
     const ob={_id:new ObjectId(id)}
     const data=await addresscollection.findOne(ob)
     res.send(data)
   })
  app.delete("/deleteaddress/:id",async(req,res)=>{
      const id=req.params.id 
      const ob={_id:new ObjectId(id)}
      const data= await addresscollection.deleteOne(ob)
      res.send(data)
    })

     app.patch("/editaddress/:id", async(req,res)=>{
        const id=req.params.id

        const ob={_id:new ObjectId(id)}

         const editdata=req.body
         const updatedata={
            $set:{
             ...editdata
            }
         }
      const apposion={upsert:true}
       const result=await addresscollection.updateOne(ob,updatedata,apposion)
       res.send(result)
    })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.listen(port,()=>{
    console.log("this service used on port on 6000")
})










