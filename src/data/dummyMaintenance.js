export const MAINTENANCE_TASKS = [
    {
        id: 'maint_1',
        propertyId: 'prop_1',
        itemId: 'item_1', // Samsung Smart Fridge
        title: 'Replace Water Filter',
        frequencyMonths: 6,
        lastCompleted: '2025-06-15',
        nextDue: '2025-12-15', // Overdue
        status: 'overdue',
        priority: 'medium',
    },
    {
        id: 'maint_2',
        propertyId: 'prop_1',
        itemId: 'item_2', // LG Washer (Changed from null to item_2 for visibility context)
        title: 'Clean Pump Filter',
        frequencyMonths: 3,
        lastCompleted: '2025-12-10',
        nextDue: '2026-03-10', // Pending, due soon
        status: 'pending',
        priority: 'high',
    },
    {
        id: 'maint_3',
        propertyId: 'prop_1', // Adjusted to prop_1 so it appears in main dashboard defaults
        itemId: 'item_3', // Dyson Vacuum
        title: 'Wash Filter',
        frequencyMonths: 1,
        lastCompleted: '2026-01-01',
        nextDue: '2026-02-01', // Pending, due very soon
        status: 'pending',
        priority: 'low',
    }
];
