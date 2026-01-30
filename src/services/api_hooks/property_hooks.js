import { useState, useEffect } from 'react';
import { PROPERTIES } from '../../data/dummyProperties';

export const useFetchProperties = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate API delay
        const timer = setTimeout(() => {
            setProperties(PROPERTIES);
            setLoading(false);
        }, 800);

        return () => clearTimeout(timer);
    }, []);

    return { properties, loading };
};
