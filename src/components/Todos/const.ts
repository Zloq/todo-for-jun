export interface Todo {
    id: string;
    title: string;
    isCompleted: boolean;
}

export interface TodoItemProps {
    todo: Todo;
}

export const INITIAL_TODOS: Todo[] = [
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
]