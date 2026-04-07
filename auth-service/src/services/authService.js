
import User from '../models/User.js';
import Outbox from '../models/Outbox.js';
import { startSession } from 'mongoose';
import { EVENT_TYPES, OUTBOX_STATUS } from '../config/constants.js';

export async function registerUser(data) {
  const session = await startSession();
  session.startTransaction();
  try {
    const user = await User.create([data], { session });
    await Outbox.create([{
      type: EVENT_TYPES.USER_REGISTERED,
      payload: { userId: user[0]._id },
      status: OUTBOX_STATUS.PENDING
    }], { session });

    await session.commitTransaction();
    return user;
  } catch (err) {
    await session.abortTransaction();
    throw err;
  }
}
