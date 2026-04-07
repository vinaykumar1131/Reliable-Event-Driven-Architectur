
import Todo from '../models/Todo.js';
export async function createWelcomeTodo(userId) {
  const exists = await Todo.findOne({ userId });
  if (!exists) {
    await Todo.create({
      userId,
      title: 'Welcome to the App'
    });
  }
}
