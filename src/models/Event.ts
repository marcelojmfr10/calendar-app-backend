import { Schema, model } from "mongoose";

const eventSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  notes: {
    type: String,
  },
  start: {
    type: Date,
    required: true,
  },
  end: {
    type: Date,
    required: true,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

eventSchema.method("toJSON", function () {
  const { __v, _id, ...object } = this.toObject();
  return { ...object, id: _id };
});

// the collection name is explicit because the existing data lives in "eventos"
export default model("Event", eventSchema, "eventos");
