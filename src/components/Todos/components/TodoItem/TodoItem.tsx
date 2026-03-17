import React from 'react';
import cn from 'classnames';
import Check from '../Check/Check';
import Remove from '../Remove/Remove';
import classes from './TodoItem.module.css';
import { useTodoStore } from 'components/Todos/store/useTodoStore';
import {Todo} from '../../const';

interface TodoItemProps {
    todo: Todo;
}

const TodoItem: React.FC<TodoItemProps> = ({todo}) => {
    const toggleTodo = useTodoStore((state) => state.toggleTodo);
    const removeTodo = useTodoStore((state) => state.removeTodo);

    return (
        <div
            className={classes.todo}
        >
            <button
                className={classes.buttonTodo}
                onClick={() => toggleTodo(todo.id)}
                aria-label={todo.isCompleted ? 'Отметить как невыполненное' : 'Отметить как выполненное'}
            >
                <Check isCompleted={todo.isCompleted}/>
                <span
                    key={todo.id}
                    className={cn(classes.text, {
                        [classes.textActiv]: todo.isCompleted
                    })}
                >
                    {todo.title}
                </span>
            </button>
            <button 
                className={classes.buttonRemove}
                onClick={() => removeTodo(todo.id)}
                aria-label="Удалить задачу"
            >
                <Remove/>
            </button>
        </div>
    );
}

export default React.memo(TodoItem);