import express, { Request, Response } from "express";
// create app 
const app = express();
// create port 
const port = 5000

const data = "my data is heir"

app.get("/" , (req: Request, res : Response) =>{
res.send("Hello al amin")
});


app.listen( port , () =>{
    console.log(`Express running port on ${port}`)
})