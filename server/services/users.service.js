import bcrypt from "bcryptjs";
import User from "../models/Users.js";

export const CreateUsers = async (request = {}) => {
  const username = request.username?.trim();
  const email = request.email?.trim().toLowerCase();
  const password = request.password;
  const age = Number(request.age);

  if (!username || !email || !password || Number.isNaN(age)) {
    return {
      success: false,
      status: 400,
      error: "Username, email, password, and age are required",
    };
  }

  if (password.length < 6) {
    return {
      success: false,
      status: 400,
      error: "Password must be at least 6 characters",
    };
  }

  if (age < 3) {
    return {
      success: false,
      status: 400,
      error: "Age must be at least 3",
    };
  }

  const exist = await User.findOne({ email });
  if (exist) {
    return {
      success: false,
      status: 409,
      error: "User already exists",
    };
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    username,
    password: hashedPassword,
    age,
    email,
  });

  return {
    success: true,
    message: "User created successfully",
    newUser: {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
      age: newUser.age,
      createdAt: newUser.createdAt,
    },
  };
};
