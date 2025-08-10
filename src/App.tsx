import { useAtom } from "jotai";
import { todosAtom, addModalAtom, api } from "./atoms/todos";
import { useEffect } from "react";
import axios from "axios";
import TodoItem from "./components/TodoItem";
import AddModal from "./components/AddModal";
import EditModal from "./components/EditModal";

export default function App() {
  const [todos, setTodos] = useAtom(todosAtom);
  const [, setAddOpen] = useAtom(addModalAtom);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(api);
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-lg mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Todo List</h1>
        <button
          onClick={() => setAddOpen(true)}
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow mb-4"
        >
          Add Todo
        </button>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
      <AddModal />
      <EditModal />
    </div>
  );
}
