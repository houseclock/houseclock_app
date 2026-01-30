import React, { createContext, useState, useContext } from 'react';
import { PROPERTIES } from '../data/dummyProperties';

const PropertyContext = createContext();

export const PropertyProvider = ({ children }) => {
    const [properties, setProperties] = useState(PROPERTIES);
    const [activePropertyId, setActivePropertyId] = useState(null);

    const activeProperty = properties.find(p => p.id === activePropertyId) || null;

    const selectProperty = (id) => {
        setActivePropertyId(id);
    };

    const addProperty = (newProperty) => {
        setProperties([...properties, newProperty]);
        setActivePropertyId(newProperty.id); // Auto-select new property
    };

    return (
        <PropertyContext.Provider value={{
            properties,
            activeProperty,
            activePropertyId,
            selectProperty,
            addProperty
        }}>
            {children}
        </PropertyContext.Provider>
    );
};

export const useProperty = () => {
    const context = useContext(PropertyContext);
    if (!context) {
        throw new Error('useProperty must be used within a PropertyProvider');
    }
    return context;
};
