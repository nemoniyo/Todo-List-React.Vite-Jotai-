import { useAtom } from "jotai";
import { editModalAtom, todosAtom, api } from "../atoms/todos";
import axios from "axios";
import { useState, useEffect } from "react";

export default function EditModal() {
    const [editModal, setEditModal] = useAtom(editModalAtom);
    const [todos, setTodos] = useAtom(todosAtom);
    const [name, setName] = useState("");
    const [status, setStatus] = useState("false");

    useEffect(() => {
        if (editModal.todo) {
            setName(editModal.todo.name);
            setStatus(editModal.todo.status ? "true" : "false");
        }
    }, [editModal]);

    const handleEdit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editModal.todo) return;
        try {
            const res = await axios.put(`${api}/${editModal.todo.id}`, {
                name,
                status: status === "true",
            });
            setTodos(todos.map((t) => (t.id === res.data.id ? res.data : t)));
            setEditModal({ open: false, todo: null });
        } catch (err) {
            console.error(err);
        }
    };

    if (!editModal.open) return null;

    return (
        <div className="flex items-center justify-center fixed z-50 inset-0 gap-[10px] flex-col backdrop-blur-[3px]">
            <div className="bg-white shadow-xl rounded-xl p-6 w-80 border border-gray-200">
                <h2 className="text-lg font-semibold mb-4">Edit Todo</h2>
                <form onSubmit={handleEdit} className="flex flex-col gap-3">
                    <input
                        type="text"
                        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                    >
                        <option value="false">Inactive</option>
                        <option value="true">Active</option>
                    </select>
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
                        >
                            Submit
                        </button>
                        <button
                            type="button"
                            onClick={() => setEditModal({ open: false, todo: null })}
                            className="bg-gray-400 hover:bg-gray-500 text-white px-4 py-2 rounded shadow"
                        >
                            Close
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
