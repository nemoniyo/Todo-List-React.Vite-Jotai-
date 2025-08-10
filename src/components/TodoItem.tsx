import { useAtom } from "jotai";
import { todosAtom, editModalAtom, api } from "../atoms/todos";
import axios from "axios";

export default function TodoItem({ todo }: any) {
    const [todos, setTodos] = useAtom(todosAtom);
    const [, setEditModal] = useAtom(editModalAtom);

    const handleDelete = async () => {
        try {
            await axios.delete(`${api}/${todo.id}`);
            setTodos(todos.filter((t) => t.id !== todo.id));
        } catch (err) {
            console.error(err);
        }
    };

    const handleToggleStatus = async () => {
        try {
            const res = await axios.put(`${api}/${todo.id}`, {
                ...todo,
                status: !todo.status,
            });
            setTodos(todos.map((t) => (t.id === res.data.id ? res.data : t)));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="flex justify-between items-center p-3 bg-white rounded shadow hover:shadow-lg transition mb-2">
            <p className={`${todo.status ? "line-through text-gray-500" : ""}`}>
                {todo.name}
            </p>
            <div className="flex gap-2">
                <button
                    onClick={handleToggleStatus}
                    className="bg-yellow-400 hover:bg-yellow-500 px-2 py-1 rounded text-white"
                >
                    {todo.status ? "Inactive" : "Active"}
                </button>
                <button
                    onClick={() => setEditModal({ open: true, todo })}
                    className="bg-blue-500 hover:bg-blue-600 px-2 py-1 rounded text-white"
                >
                    Edit
                </button>
                <button
                    onClick={handleDelete}
                    className="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-white"
                >
                    Delete
                </button>
            </div>
        </div>
    );
}
