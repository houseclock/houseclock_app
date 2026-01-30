import { useState, useEffect } from 'react';
import { useItems } from '../../context/ItemContext';

export const useFetchItems = (propertyId) => {
    const { getItemsByProperty, items: allItems } = useItems();
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Keeping a small delay or just setting directly
        // Removing delay for instant updates which is better UX for "add item" verification
        if (propertyId) {
            const filtered = getItemsByProperty(propertyId);
            // Sort by createdAt descending (newest first)
            filtered.sort((a, b) => {
                const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
                const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
                return dateB - dateA;
            });
            setItems(filtered);
        } else {
            setItems([]);
        }
        setLoading(false);
    }, [propertyId, allItems]); // Re-run when context items change

    const refresh = () => {
        setLoading(true);
        if (propertyId) {
            setTimeout(() => {
                const filtered = getItemsByProperty(propertyId);
                // Sort by createdAt descending (newest first)
                filtered.sort((a, b) => {
                    const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0);
                    const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0);
                    return dateB - dateA;
                });
                setItems(filtered);
                setLoading(false);
            }, 800);
        } else {
            setLoading(false);
        }
    };

    return { items, loading, refresh };
};

export const useItemDetail = (itemId) => {
    const { getItemById, items: allItems } = useItems();
    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!itemId) {
            setLoading(false);
            return;
        }
        const found = getItemById(itemId);
        setItem(found || null);
        setLoading(false);
    }, [itemId, allItems]);

    return { item, loading };
};
