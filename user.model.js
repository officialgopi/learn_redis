import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: {
    type: String,
    unique: true,
  },
});

const UserModel = mongoose.model("User", userSchema);

export { UserModel };
