import {create} from 'zustand';
import { Todo } from '../const'

interface TodoStore {
    todos: Todo[];
    addTodo: (title: string) => void;
    toggleTodo: (id: string) => void;
    removeTodo: (id: string) => void;
    updateTodoTitle: (id: string, title: string) => void;
    clearCompleted: () => void;
    filter: 'all' | 'active' | 'completed';
    setFilter: (filter: 'all' | 'active' | 'completed') => void;
}

const initialTodos: Todo[] = [
    {
        id: '1',
        title: 'Finish the essay',
        isCompleted: false,
    },
    {
        id: '2',
        title: 'Read a book',
        isCompleted: false,
    },
    {
        id: '3',
        title: 'Go to the gym',
        isCompleted: false,
    }
];

export const useTodoStore = create<TodoStore>((set) => ({
    todos: initialTodos,
    filter: 'all',

    setFilter: (filter) => set({ filter }),
    
    addTodo: (title) =>
        set((state) => ({
        todos: [
            {
            id: Date.now().toString(),
            title,
            isCompleted: false,
            },
            ...state.todos,
        ],
        })),
    
    toggleTodo: (id) =>
        set((state) => ({
        todos: state.todos.map((todo) =>
            todo.id === id 
            ? { ...todo, isCompleted: !todo.isCompleted } 
            : todo
        ),
        })),
    
    removeTodo: (id) =>
        set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id),
        })),
    
    updateTodoTitle: (id, title) =>
        set((state) => ({
        todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, title } : todo
        ),
        })),
    
    clearCompleted: () =>
        set((state) => ({
        todos: state.todos.filter((todo) => !todo.isCompleted),
        })),
}));

export const useCompletedTodos = () =>
  useTodoStore((state) => 
    state.todos.filter((todo) => todo.isCompleted)
);

export const useActiveTodos = () =>
  useTodoStore((state) => 
    state.todos.filter((todo) => !todo.isCompleted)
);