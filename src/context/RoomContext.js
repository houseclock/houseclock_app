import React, { createContext, useState, useContext } from 'react';
import { ROOMS } from '../data/dummyRooms';

const RoomContext = createContext();

export const RoomProvider = ({ children }) => {
    const [rooms, setRooms] = useState(ROOMS);

    const getRoomsByProperty = (propertyId) => {
        return rooms.filter(r => r.propertyId === propertyId);
    };

    const addRoom = (newRoom) => {
        const roomWithId = {
            ...newRoom,
            id: `room_${Date.now()}`
        };
        setRooms(prev => [...prev, roomWithId]);
        return roomWithId;
    };

    const getRoomById = (roomId) => {
        return rooms.find(r => r.id === roomId);
    };

    return (
        <RoomContext.Provider value={{
            rooms,
            getRoomsByProperty,
            addRoom,
            getRoomById
        }}>
            {children}
        </RoomContext.Provider>
    );
};

export const useRoom = () => {
    const context = useContext(RoomContext);
    if (!context) {
        throw new Error('useRoom must be used within a RoomProvider');
    }
    return context;
};
