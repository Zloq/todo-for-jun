import React from 'react';
import { useSetFilter } from '../../store/todoSelectors';
import classes from './TodoFilters.module.css';

interface TodoFiltersProps {
    stats: {
        total: number;
        active: number;
        completed: number;
    };
    filter: 'all' | 'active' | 'completed';
}

const TodoFilters: React.FC<TodoFiltersProps> = ({ stats, filter }) => {
    const setFilter = useSetFilter();
    
    return (
        <div className={classes.filters}>
            <button
                className={`${classes.filterButton} ${filter === 'all' ? classes.active : ''}`}
                onClick={() => setFilter('all')}
            >
                Все ({stats.total})
            </button>
            <button
                className={`${classes.filterButton} ${filter === 'active' ? classes.active : ''}`}
                onClick={() => setFilter('active')}
            >
                Активные ({stats.active})
            </button>
            <button
                className={`${classes.filterButton} ${filter === 'completed' ? classes.active : ''}`}
                onClick={() => setFilter('completed')}
            >
                Завершенные ({stats.completed})
            </button>
        </div>
    );
};

export default TodoFilters;