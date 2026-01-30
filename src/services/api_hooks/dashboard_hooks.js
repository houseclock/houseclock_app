import { useState, useEffect } from 'react';
import { useFetchItems } from './item_hooks';
import { useFetchMaintenance } from './maintenance_hooks';

export const useDashboardStats = (propertyId) => {
    const { items, loading: itemsLoading } = useFetchItems(propertyId);
    const { tasks, loading: tasksLoading } = useFetchMaintenance(propertyId);

    const [stats, setStats] = useState({
        totalItems: 0,
        overdueTasks: 0,
        upcomingTasks: 0,
        expiringWarranties: 0,
        urgentCount: 0,
        loading: true
    });

    useEffect(() => {
        if (itemsLoading || tasksLoading) return;

        const now = new Date();
        const next30Days = new Date();
        next30Days.setDate(now.getDate() + 30);

        // Calculate functionality
        const totalItems = items.length;

        // Maintenance Stats
        const overdueTasks = tasks.filter(t => {
            const dueDate = new Date(t.nextDue);
            return dueDate < now && t.status !== 'completed';
        }).length;

        const upcomingTasks = tasks.filter(t => {
            const dueDate = new Date(t.nextDue);
            return dueDate >= now && dueDate <= next30Days && t.status !== 'completed';
        }).length;

        // Warranty Stats
        const expiringWarranties = items.filter(i => {
            if (!i.purchaseDate || !i.warrantyMonths) return false;

            const purchase = new Date(i.purchaseDate);
            const warrantyEnd = new Date(purchase);
            warrantyEnd.setMonth(purchase.getMonth() + parseInt(i.warrantyMonths));

            return warrantyEnd >= now && warrantyEnd <= next30Days;
        }).length;

        setStats({
            totalItems,
            overdueTasks,
            upcomingTasks,
            expiringWarranties,
            urgentCount: overdueTasks + expiringWarranties,
            loading: false
        });

    }, [items, tasks, itemsLoading, tasksLoading]);

    return {
        stats,
        items,
        tasks,
        loading: itemsLoading || tasksLoading
    };
};
