
require('dotenv').config()
const express=require('express')
const app=express()



app.get('/home',(req,res)=>{
    return res.json({
        message:"home ",
        success:true
    })
})
console.log(process.env.PORT);


app.listen(process.env.PORT, () => {
    console.log(`Server is running at http://localhost:${process.env.PORT}`);
});