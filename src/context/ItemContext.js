import React, { createContext, useState, useContext } from 'react';
import { ITEMS } from '../data/dummyItems';

const ItemContext = createContext();

export const ItemProvider = ({ children }) => {
    const [items, setItems] = useState(ITEMS);

    const getItemsByProperty = (propertyId) => {
        return items.filter(i => i.propertyId === propertyId);
    };

    const getItemById = (itemId) => {
        return items.find(i => i.id === itemId);
    };

    const addItem = (newItem) => {
        const itemWithId = {
            ...newItem,
            id: `item_${Date.now()}`,
            createdAt: new Date().toISOString(),
            image: newItem.image ? newItem.image : null // Handle image logic
        };
        setItems(prev => [...prev, itemWithId]);
        return itemWithId;
    };

    const updateItem = (updatedItem) => {
        setItems(prev => prev.map(item =>
            item.id === updatedItem.id ? { ...item, ...updatedItem } : item
        ));
    };

    const deleteItem = (itemId) => {
        setItems(prev => prev.filter(item => item.id !== itemId));
    };

    return (
        <ItemContext.Provider value={{
            items,
            getItemsByProperty,
            getItemById,
            addItem,
            updateItem,
            deleteItem
        }}>
            {children}
        </ItemContext.Provider>
    );
};

export const useItems = () => {
    const context = useContext(ItemContext);
    if (!context) {
        throw new Error('useItems must be used within an ItemProvider');
    }
    return context;
};
