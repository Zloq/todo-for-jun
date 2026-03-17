import React, { useMemo } from 'react';
import TodoItem from './components/TodoItem/TodoItem';
import CreateTodoField from './components/CreateTodoField/CreateTodoField';
import TodoFilters from './components/TodoFilters/TodoFilters';
import ProgressBar from './components/ProgressBar/ProgressBar';
import { useTodos, useFilter, useAddTodo } from './store/todoSelectors';
import classes from './Todos.module.css';

const Todos: React.FC = () => {
    const allTodos = useTodos();
    const filter = useFilter();
    const addTodo = useAddTodo();
    
    const filteredTodos = useMemo(() => {
        switch (filter) {
            case 'active':
                return allTodos.filter(todo => !todo.isCompleted);
            case 'completed':
                return allTodos.filter(todo => todo.isCompleted);
            default:
                return allTodos;
        }
    }, [allTodos, filter]);
    
    const stats = useMemo(() => {
        const completed = allTodos.filter(t => t.isCompleted).length;
        const total = allTodos.length;
        return {
            total,
            completed,
            active: total - completed,
            percent: total ? (completed / total) * 100 : 0
        };
    }, [allTodos]);
    
    return (
        <div className={classes.app}>
            <h1 className={classes.header}>Список задач</h1>
            <ProgressBar stats={stats} />
            <TodoFilters stats={stats} filter={filter} />
            <CreateTodoField addTodo={addTodo} />
            {filteredTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </div>
    );
};

export default Todos;