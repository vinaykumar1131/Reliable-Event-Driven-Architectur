
import { connect } from 'amqplib';
import db from './config/db.js';
import { createWelcomeTodo } from './services/todoService.js';
import dotenv from 'dotenv';
dotenv.config();

async function start() {
  db(process.env.MONGO_URI);
  console.log("process.env.RABBITMQ_UR", process.env.RABBITMQ_URL);
  const conn = await connect(process.env.RABBITMQ_URL);
  const channel = await conn.createChannel();

  await channel.assertQueue(process.env.QUEUE_NAME);

  channel.consume(process.env.QUEUE_NAME, async (msg) => {
    const data = JSON.parse(msg.content.toString());
    console.log("data", data);
    await createWelcomeTodo(data.userId);

    channel.ack(msg);
  });
}

start();
