import { useState, useEffect } from 'react';
import { useMaintenance } from '../../context/MaintenanceContext';

export const useFetchMaintenance = (propertyId) => {
    const { getTasksByProperty } = useMaintenance();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // Simulate network delay for realism, though data is now sync via Context
        const timer = setTimeout(() => {
            const filtered = getTasksByProperty(propertyId);
            // Sort by urgency
            filtered.sort((a, b) => new Date(a.nextDue) - new Date(b.nextDue));

            setTasks(filtered);
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [propertyId, getTasksByProperty]); // Re-run when property changes or tasks update

    return { tasks, loading };
};
