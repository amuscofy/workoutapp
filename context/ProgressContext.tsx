import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Measurement {
    id: string;
    date: string;
    weight: string; // Stored as string for input handling, converted for charts
    chest?: string;
    waist?: string;
    arms?: string;
}

export interface ProgressPhoto {
    id: string;
    date: string;
    uri: string;
}

interface ProgressContextType {
    measurements: Measurement[];
    photos: ProgressPhoto[];
    addMeasurement: (measurement: Measurement) => void;
    addPhoto: (photo: ProgressPhoto) => void;
    deleteMeasurement: (id: string) => void;
    deletePhoto: (id: string) => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider = ({ children }: { children: ReactNode }) => {
    // Initial Data
    const [measurements, setMeasurements] = useState<Measurement[]>([]);

    const [photos, setPhotos] = useState<ProgressPhoto[]>([]);

    const addMeasurement = (measurement: Measurement) => {
        setMeasurements(prev => [measurement, ...prev]);
    };

    const deleteMeasurement = (id: string) => {
        setMeasurements(prev => prev.filter(m => m.id !== id));
    };

    const addPhoto = (photo: ProgressPhoto) => {
        setPhotos(prev => [photo, ...prev]);
    };

    const deletePhoto = (id: string) => {
        setPhotos(prev => prev.filter(p => p.id !== id));
    };

    return (
        <ProgressContext.Provider value={{ measurements, photos, addMeasurement, addPhoto, deleteMeasurement, deletePhoto }}>
            {children}
        </ProgressContext.Provider>
    );
};

export const useProgress = () => {
    const context = useContext(ProgressContext);
    if (!context) {
        throw new Error('useProgress must be used within a ProgressProvider');
    }
    return context;
};
