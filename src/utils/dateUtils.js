
/**
 * Checks if a task is overdue based on its nextDue date string (YYYY-MM-DD).
 * @param {string} nextDue - The due date string in YYYY-MM-DD format.
 * @returns {boolean} - True if the task is overdue (strictly before today).
 */
export const isTaskOverdue = (nextDue) => {
    if (!nextDue) return false;
    const [year, month, day] = nextDue.split('-').map(Number);
    const dueDate = new Date(year, month - 1, day);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return dueDate < today;
};
