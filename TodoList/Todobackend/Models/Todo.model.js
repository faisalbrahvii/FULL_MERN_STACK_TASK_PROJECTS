import mongoose from "mongoose";

const TodoSchema = new mongoose.Schema({
  task: {
    type: String,
    required: true
  },
  done : {
    type : Boolean,
    default : false,
  }
});

const TodosModel = mongoose.model("Todo", TodoSchema);
export default TodosModel;
