import { model, Schema } from "mongoose";

const UsersSchema = new Schema(
  {
    username: { type: String, maxlength: 100, required: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    age: { type: Number, required: true, min: 3 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true }
);

const User = model("User", UsersSchema);

export default User;
