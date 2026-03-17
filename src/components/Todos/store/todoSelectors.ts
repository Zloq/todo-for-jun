import { useTodoStore } from './useTodoStore';

export const useTodos = () => useTodoStore((state) => state.todos);
export const useFilter = () => useTodoStore((state) => state.filter);
export const useAddTodo = () => useTodoStore((state) => state.addTodo);
export const useToggleTodo = () => useTodoStore((state) => state.toggleTodo);
export const useRemoveTodo = () => useTodoStore((state) => state.removeTodo);
export const useSetFilter = () => useTodoStore((state) => state.setFilter);
export const useClearCompleted = () => useTodoStore((state) => state.clearCompleted);

export const useCompletedTodos = () =>
  useTodoStore(
    (state) => state.todos.filter((todo) => todo.isCompleted)
  );

export const useActiveTodos = () =>
  useTodoStore(
    (state) => state.todos.filter((todo) => !todo.isCompleted)
  );

export const useFilteredTodos = () =>
  useTodoStore(
    (state) => {
      switch (state.filter) {
        case 'active':
          return state.todos.filter((todo) => !todo.isCompleted);
        case 'completed':
          return state.todos.filter((todo) => todo.isCompleted);
        default:
          return state.todos;
      }
    }
  );

export const useTodoStats = () =>
  useTodoStore(
    (state) => {
      const completed = state.todos.filter((t) => t.isCompleted);
      const total = state.todos.length;
      const completedCount = completed.length;
      const activeCount = total - completedCount;
      const completedPercent = total ? (completedCount / total) * 100 : 0;

      return {
        total,
        completed: completedCount,
        active: activeCount,
        completedPercent,
      };
    }
  );