import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Set {
    id: string;
    reps: string;
    weight: string;
    completed: boolean;
}

export interface Exercise {
    id: string;
    name: string;
    sets: Set[];
}

export interface CompletedWorkout {
    id: string;
    name: string;
    date: string;
    duration: string; // Stored as formatted string for now, e.g. "45m"
    volume: number;
    exercises: Exercise[];
}

interface WorkoutContextType {
    history: CompletedWorkout[];
    addWorkout: (workout: CompletedWorkout) => void;
    deleteWorkout: (id: string) => void;
}

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export const WorkoutProvider = ({ children }: { children: ReactNode }) => {
    const [history, setHistory] = useState<CompletedWorkout[]>([]);

    const addWorkout = (workout: CompletedWorkout) => {
        let uniqueName = workout.name;
        let count = 1;

        // Check if exact name exists
        const exactMatch = history.some(w => w.name === uniqueName);

        if (exactMatch) {
            // Find all workouts that start with this name
            const relatedWorkouts = history.filter(w => w.name.startsWith(workout.name));

            // Extract the numbers from these workout names
            const numbers = relatedWorkouts.map(w => {
                // Split by the name to isolate the potential number
                const parts = w.name.split(workout.name);
                const suffix = parts[1]?.trim(); // "2", "3", etc.
                return suffix ? parseInt(suffix) : 1;
            }).filter(n => !isNaN(n)); // Keep valid numbers

            if (numbers.length > 0) {
                // Get the highest number and add 1
                const maxNum = Math.max(...numbers);
                count = maxNum + 1;
                uniqueName = `${workout.name} ${count}`;
            } else {
                // If no numbers found but match exists (e.g. "Push Day" exists, make it "Push Day 2")
                uniqueName = `${workout.name} 2`;
            }
        }

        setHistory(prev => [{ ...workout, name: uniqueName }, ...prev]);
    };

    const deleteWorkout = (id: string) => {
        setHistory(prev => prev.filter(workout => workout.id !== id));
    };

    return (
        <WorkoutContext.Provider value={{ history, addWorkout, deleteWorkout }}>
            {children}
        </WorkoutContext.Provider>
    );
};

export const useWorkout = () => {
    const context = useContext(WorkoutContext);
    if (!context) {
        throw new Error('useWorkout must be used within a WorkoutProvider');
    }
    return context;
};
