import mongoose from "mongoose";
import "dotenv/config";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Database connected");
  } catch (error) {
    console.error("Database connection failed", error);
    process.exit(1);
  }
};

await connectDb();

import express from "express";
import { UserModel } from "./user.model.js";
import redis from "ioredis";

const redisClient = new redis({
  host: "localhost",
  port: 6379,
});
const app = express();

app.get("/", async (_, res) => {
  try {
    let users = JSON.parse(await redisClient.get("users"));

    if (!users) {
      users = await UserModel.find();
      await redisClient.set("users", JSON.stringify(users));
    }

    res.status(200).json({
      message: "Success",
      data: {
        users,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
});

app.get("/create", async (_, res) => {
  try {
    const user = await UserModel.create({
      name: "Gopi",
      email: `Hx4bP-${Math.random() * 1000}@example.com`,
    });
    const users = await UserModel.find();

    await redisClient.set("users", JSON.stringify(users));

    res.status(201).json({
      message: "Created",
      data: {
        user,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error,
    });
  }
});

app.listen(4400, () => {
  console.log("Server is running on port 4400");
});
