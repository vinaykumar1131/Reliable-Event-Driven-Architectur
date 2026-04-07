
import { model, Schema } from 'mongoose';

export default model('Outbox', new Schema({
  type: String,
  payload: Object,
  status: String
}));
