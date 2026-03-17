import React from 'react';
import classes from './ProgressBar.module.css';

interface ProgressBarProps {
    stats: {
        percent: number;
    };
}

const ProgressBar: React.FC<ProgressBarProps> = ({ stats }) => {
    return (
        <div className={classes.progressContainer}>
            <div className={classes.progressInfo}>
                <span>Прогресс выполнения:</span>
                <span>{Math.round(stats.percent)}%</span>
            </div>
            <div className={classes.progressBar}>
                <div 
                    className={classes.progressFill} 
                    style={{ width: `${stats.percent}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;