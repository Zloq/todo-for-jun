import { useState } from "react";
import { Todo } from "../const";

export const useTodos = (INITIAL_TODOS: Todo[]) => {
    const [todos, setTodos] = useState<Todo[]>(INITIAL_TODOS);

    const changeTodo = (id: string) => {
        setTodos(prev => prev.map(todo => 
        todo.id === id
            ? {...todo, isCompleted: !todo.isCompleted}
            : todo
        ));
    };

    const removeTodo = (id: string) => setTodos(prev => prev.filter(todo => todo.id !== id))

    const addTodo = (title: string) => {
        const newTodo: Todo = {
            id: Date.now().toString(),
            title,
            isCompleted: false
        }
        setTodos(prev => [newTodo, ...prev])
    }

  return {todos, changeTodo, removeTodo, addTodo};
};