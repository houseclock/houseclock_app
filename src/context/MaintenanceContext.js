import React, { createContext, useState, useContext } from 'react';
import { MAINTENANCE_TASKS } from '../data/dummyMaintenance';
import { MAINTENANCE_HISTORY } from '../data/dummyMaintenanceHistory';

const MaintenanceContext = createContext();

export const MaintenanceProvider = ({ children }) => {
    const [tasks, setTasks] = useState(MAINTENANCE_TASKS);
    const [history, setHistory] = useState(MAINTENANCE_HISTORY);

    const getTasksByProperty = (propertyId) => {
        return tasks.filter(t => !propertyId || t.propertyId === propertyId);
    };

    const addMaintenance = (newTask) => {
        const taskWithId = {
            ...newTask,
            id: `task_${Date.now()}`,
            createdAt: new Date().toISOString(),
            status: 'pending'
        };
        setTasks(prev => [...prev, taskWithId]);
    };

    const updateTask = (taskId, updates) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t));
    };

    const deleteTask = (taskId) => {
        setTasks(prev => prev.filter(t => t.id !== taskId));
    };

    const completeTask = (taskId) => {
        const task = tasks.find(t => t.id === taskId);
        if (!task) return;

        const freq = parseInt(task.frequencyMonths, 10) || 12;

        const now = new Date();
        const nextDue = new Date(now);
        nextDue.setMonth(now.getMonth() + freq);

        const completedDateStr = now.toISOString().split('T')[0];
        const nextDueStr = nextDue.toISOString().split('T')[0];

        // Add to history
        const historyEntry = {
            id: `hist_${Date.now()}`,
            taskId: task.id,
            taskTitle: task.title,
            completedDate: completedDateStr, // Standardized
            itemId: task.itemId,
            propertyId: task.propertyId
        };
        setHistory(prev => [historyEntry, ...prev]);

        // Update task
        setTasks(prev => prev.map(t => {
            if (t.id !== taskId) return t;
            return {
                ...t,
                lastCompleted: completedDateStr,
                nextDue: nextDueStr,
                status: 'pending'
            };
        }));
    };

    const getTaskHistory = (taskId) => {
        return history.filter(h => h.taskId === taskId);
    };

    const getHistoryByItem = (itemId) => {
        return history.filter(h => h.itemId === itemId).sort((a, b) => new Date(b.completedDate) - new Date(a.completedDate));
    };

    return (
        <MaintenanceContext.Provider value={{
            tasks,
            getTasksByProperty,
            addMaintenance,
            updateTask,
            deleteTask,
            completeTask,
            getTaskHistory,
            getHistoryByItem
        }}>
            {children}
        </MaintenanceContext.Provider>
    );
};

export const useMaintenance = () => useContext(MaintenanceContext);
