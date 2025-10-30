import mongoose from "mongoose";

const complaintSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  date: {
    type: Date,
    required: true, // sent date
  },
  status: {
    type: String,
    enum: ["pending", "resolved", "rejected"],
    default: "pending",
  },
});

const studentSchema = mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  sid: {
    type: String,
    required: true,
    unique: true, 
  },
  branch: {
    type: String,
    required: true,
  },
  roomNumber: {
    type: String,
    required: true,
  },
  complaints: {
    type: [complaintSchema], // Array of complaint objects
    default: [],
  },
});

export default mongoose.model("Complaint", studentSchema);
//mongoose.model creates a monogoose model

//mongoose.model(modelName, schema)
//here modelName is name of the model
// Mongoose will also create a collection in MongoDB automatically.
// Collection name = lowercase plural of model name
// Example: "Complaint" → MongoDB collection = complaints