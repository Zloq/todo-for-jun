declare module '*.jsx' {
  import React from 'react';
  
  interface TodoItemProps {
    todo: {
      id: number;
      title: string;
      isCompleted: boolean;
    };
    changeTodo: (id: number) => void;
    removeTodo: (id: number) => void;
  }
  
  interface CreateTodoFieldProps {
    setTodos: React.Dispatch<React.SetStateAction<Array<{
      id: number;
      title: string;
      isCompleted: boolean;
    }>>>;
  }
  
  export const Check: React.FC<{ isCompleted: boolean }>;
  export const Remove: React.FC<{ onClick: () => void }>;
  export const TodoItem: React.FC<TodoItemProps>;
  export const CreateTodoField: React.FC<CreateTodoFieldProps>;
  export const Todos: React.FC;
}