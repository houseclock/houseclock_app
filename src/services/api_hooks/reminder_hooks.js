import { useState, useEffect } from 'react';
import { MAINTENANCE_TASKS } from '../../data/dummyMaintenance';

export const useFetchReminders = (propertyId) => {
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        // Simulate fetching reminders (derived from maintenance for now)
        const timer = setTimeout(() => {
            const urgent = MAINTENANCE_TASKS.filter(
                t => (!propertyId || t.propertyId === propertyId) && t.nextDue
            ).map(t => ({
                id: `rem_${t.id}`,
                title: `Due: ${t.title}`,
                date: t.nextDue,
                type: 'maintenance'
            }));

            setReminders(urgent);
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, [propertyId]);

    return { reminders, loading };
};
