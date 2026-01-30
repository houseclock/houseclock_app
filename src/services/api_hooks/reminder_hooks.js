import { useState, useEffect } from 'react';
import { useFetchMaintenance } from './maintenance_hooks';
import { useFetchItems } from './item_hooks';
import { isTaskOverdue } from '../../utils/dateUtils';

export const useFetchReminders = (propertyId) => {
    const { tasks, loading: tasksLoading } = useFetchMaintenance(propertyId);
    const { items, loading: itemsLoading } = useFetchItems(propertyId);
    const [reminders, setReminders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (tasksLoading || itemsLoading) return;

        const allReminders = [];
        const now = new Date();
        const next30Days = new Date();
        next30Days.setDate(now.getDate() + 30);

        // 1. Overdue & Upcoming Maintenance
        tasks.forEach(task => {
            const isOverdue = isTaskOverdue(task.nextDue);

            // Check if upcoming (within 30 days) if not overdue
            let isUpcoming = false;
            if (!isOverdue) {
                const [year, month, day] = task.nextDue.split('-').map(Number);
                const dueDate = new Date(year, month - 1, day);
                isUpcoming = dueDate >= now && dueDate <= next30Days;
            }

            if ((isOverdue || isUpcoming) && task.status !== 'completed') {
                allReminders.push({
                    id: `maint_${task.id}`,
                    type: 'maintenance',
                    title: task.title,
                    date: task.nextDue,
                    isOverdue,
                    data: task
                });
            }
        });

        // 2. Expiring Warranties
        items.forEach(item => {
            if (item.purchaseDate && item.warrantyMonths) {
                const purchase = new Date(item.purchaseDate);
                const expiry = new Date(purchase);
                expiry.setMonth(purchase.getMonth() + parseInt(item.warrantyMonths));

                // Check if expiring in next 30 days or already expired recently (e.g. last 30 days?) 
                // For now, let's show expirations coming up in next 30 days or expired but logically "active" warnings?
                // Let's stick to upcoming expirations for "Reminders" usually.
                // Or maybe expired warranties are also important.

                // Let's include if expiry is in the future <= 30 days, OR if it expired in the past.
                // Actually expired warranty isn't an "action" usually unless you want to extend it.
                // But let's show "Warranty Expiring Soon" as the reminder.

                const isExpiringSoon = expiry >= now && expiry <= next30Days;
                // If it is already expired, maybe we don't show it as a "reminder" unless it's very recent?
                // Let's stick to "Expiring Soon".

                if (isExpiringSoon) {
                    allReminders.push({
                        id: `warr_${item.id}`,
                        type: 'warranty',
                        title: `Warranty Expiring: ${item.name}`,
                        date: expiry.toISOString().split('T')[0], // YYYY-MM-DD
                        isOverdue: false, // It's upcoming
                        data: item
                    });
                }
            }
        });

        // Sort by date (earliest first)
        allReminders.sort((a, b) => {
            const dateA = new Date(a.date);
            const dateB = new Date(b.date);
            return dateA - dateB;
        });

        setReminders(allReminders);
        setLoading(false);

    }, [tasks, items, tasksLoading, itemsLoading]);

    return { reminders, loading: loading || tasksLoading || itemsLoading };
};
