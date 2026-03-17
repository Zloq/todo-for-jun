import React, { useState } from 'react';
import { BsPlus } from 'react-icons/bs';
import classes from './CreateTodoField.module.css';

interface CreateTodoFieldProps {
    addTodo: (title: string) => void;
}

const CreateTodoField: React.FC<CreateTodoFieldProps> = ({ addTodo }) => {
  const [title, setTitle] = useState('');

  const handleAddTodo = () => {
        if (title.trim()) {
        addTodo(title);
        setTitle('');
        }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && title.trim()) {
        addTodo(title);
        setTitle('');
    }
  };

    return (
        <div className={classes.createTodoField}>
        <input
            type="text"
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            onKeyDown={handleKeyDown}
            className={classes.fieldAddition}
            placeholder="Добавьте новую задачу"
        />
        <button onClick={handleAddTodo} className={classes.addButton}>
           {React.createElement(BsPlus)}
        </button>
        </div>
    );
};

export default CreateTodoField;