import { useAtom } from "jotai";
import { addModalAtom, todosAtom, api } from "../atoms/todos";
import axios from "axios";
import { useState } from "react";

export default function AddModal() {
    const [open, setOpen] = useAtom(addModalAtom);
    const [todos, setTodos] = useAtom(todosAtom);
    const [name, setName] = useState("");
    const [status, setStatus] = useState("false");

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post(api, {
                name,
                status: status === "true",
            });
            setTodos([...todos, res.data]);
            setOpen(false);
            setName("");
            setStatus("false");
        } catch (err) {
            console.error(err);
        }
    };

    if (!open) return null;

    return (
        <div className="flex items-center justify-center fixed z-50 inset-0 gap-[10px] flex-col backdrop-blur-[3px]">
            <div className="bg-white shadow-xl rounded-xl p-6 w-80 border border-gray-200">
                <h2 className="text-lg font-semibold mb-4">Add Todo</h2>
                <form onSubmit={handleAdd} className="flex flex-col gap-3">
                    <input
                        type="text"
                        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter name"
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
                            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded shadow"
                        >
                            Save
                        </button>
                        <button
                            type="button"
                            onClick={() => setOpen(false)}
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
