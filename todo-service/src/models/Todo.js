
import { model, Schema } from 'mongoose';

export default model('Todo', new Schema({
  userId: String,
  title: String
}));
