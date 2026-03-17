import React from 'react';
import cn from 'classnames';
import { BsCheck } from 'react-icons/bs';
import classes from './Check.module.css';

interface CheckProps {
  isCompleted: boolean;
}

const Check: React.FC<CheckProps> = ({isCompleted}) => {
    return (
        <div
            className={cn(classes.check, {
                [classes.checkActiv]: isCompleted
            }
            )}
        >
            {isCompleted && 
                <BsCheck
                    className={classes.icon}
                    size={20}
                />
            }
        </div>
    );
}

export default Check;