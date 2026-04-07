import 'dotenv/config';
import mongoose from 'mongoose';
import Outbox from '../models/Outbox.js';
import { OUTBOX_STATUS } from '../config/constants.js';
import { connectRabbitMQ } from '../config/rabbitmq.js';

const startWorker = async () => {
  try {
    console.log('Starting Outbox Worker...');

    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected in worker');

    const channel = await connectRabbitMQ();

    await channel.assertQueue(process.env.QUEUE_NAME, {
      durable: true
    });


    setInterval(async () => {
      const events = await Outbox.find({
        status: OUTBOX_STATUS.PENDING
      });

      if (events.length === 0) {
        console.log('No pending events');
        return;
      }

      console.log(`Found ${events.length} pending events`);

      for (const event of events) {
        try {
          channel.sendToQueue(
            process.env.QUEUE_NAME,
            Buffer.from(JSON.stringify(event.payload)),
            { persistent: true }
          );

          await Outbox.updateOne(
            { _id: event._id },
            { status: OUTBOX_STATUS.SENT }
          );

          console.log(`Event sent: ${event._id}`);
        } catch (err) {
          console.error(` Failed event ${event._id}, retry later`);
        }
      }
    }, 5000);

  } catch (error) {
    console.error('Worker failed to start:', error.message);
    process.exit(1);
  }
};

startWorker();