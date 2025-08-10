import { atom } from "jotai";

export interface Todo {
    id: number;
    name: string;
    status: boolean;
}

export const api = "https://67d66133286fdac89bc1c086.mockapi.io/users";

export const todosAtom = atom<Todo[]>([]);
export const addModalAtom = atom(false);
export const editModalAtom = atom<{ open: boolean; todo: Todo | null }>({
    open: false,
    todo: null,
});
