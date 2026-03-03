// console.log("Hello server!")


// let obtainMarks = 895;
// let totalMarks = 1100;
// let percentage = (obtainMarks / totalMarks) * 100;
// console.log ("Percentage: " + percentage)
import express from "express";
const app = express();
app.get("/weather",(req, res)=>{
    res.send("The weather is Sunny today")
})
app.listen(8000,()=>{
    console.log("Server is running Successfully on port 8000")
})