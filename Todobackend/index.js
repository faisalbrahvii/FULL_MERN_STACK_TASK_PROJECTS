import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import TodosModel from "./Models/Todo.model.js"

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/test')

app.post('/add' , (req , res )=>{
    const task = req.body.task
    TodosModel.create({
        task : task
    }).then(result => res.json(result))
    .catch(err => err.json(err))
})

app.get('/get' , ( req , res ) => {
  TodosModel.find()
  .then(result => res.json(result))
  .catch(err => res.json(err))
  
})

app.put('/update/:id' , (req , res)=>{
  const {id} = req.params;
  TodosModel.findByIdAndUpdate({_id : id} ,{done : true})
  .then(result => res.json(result))
  .catch(err => res.json(err))
})

app.delete('/delete/:id' , (req , res) =>{
  const {id} = req.params;
  TodosModel.findByIdAndDelete({_id : id})
  .then(result => res.json(result))
  .catch(err => res.json(err))
})

app.listen(3000, () => {
  console.log(" Server is running on port 3000!");
});
