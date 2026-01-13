import Todo from "../models/todoModel.js";

//createTodolist
export const createTodo = async (req, res) => {
  try {
    const todo = await Todo.create({
      text: req.body.text,
    });
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//getTodo
export const getTodo = async (req, res) => {
  try {
    const todos = await Todo.find();
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//UpdateTodo
export const updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { text: req.body.text },
      { new: true }
    );
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//DeleteTodo
export const deleteTodo = async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Todo Deleted Successfully !" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
