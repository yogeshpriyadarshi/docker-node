import express  from 'express'

const app = express();
const PORT = process.env.PROT ?? 8080;


app.get('/',(req,res)=>{
    return res.json({mess:"I am in Node"}); 
})


app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
})