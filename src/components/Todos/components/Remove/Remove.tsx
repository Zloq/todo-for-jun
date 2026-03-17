import React from 'react';
import { BsTrash } from 'react-icons/bs';
import classes from './Remove.module.css';

const Remove: React.FC = () => {
    return (
        <div className={classes.check}>
            <BsTrash
                className={classes.icon}
                size={22}
            />
        </div>
    );
}

export default Remove;