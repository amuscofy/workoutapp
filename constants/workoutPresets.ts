import { Exercise } from "@/context/WorkoutContext";

export interface PresetWorkout {
    id: string;
    name: string;
    description: string;
    exercises: {
        name: string;
        sets: number;
    }[];
}

export const WORKOUT_PRESETS: PresetWorkout[] = [
    {
        id: 'push-1',
        name: 'Push Day (Strength)',
        description: 'Chest, Shoulders, and Triceps focus with heavy compounds.',
        exercises: [
            { name: 'Barbell Bench Press', sets: 4 },
            { name: 'Overhead Press', sets: 3 },
            { name: 'Incline Dumbbell Press', sets: 3 },
            { name: 'Lateral Raises', sets: 3 },
            { name: 'Tricep Pushdowns', sets: 3 },
        ]
    },
    {
        id: 'pull-1',
        name: 'Pull Day (Hypertrophy)',
        description: 'Back and Biceps volume training.',
        exercises: [
            { name: 'Deadlift', sets: 3 },
            { name: 'Pull-Ups', sets: 3 },
            { name: 'Barbell Row', sets: 4 },
            { name: 'Face Pulls', sets: 3 },
            { name: 'Barbell Curls', sets: 3 },
            { name: 'Hammer Curls', sets: 3 },
        ]
    },
    {
        id: 'legs-1',
        name: 'Leg Day',
        description: 'Quads, Hamstrings, and Calves.',
        exercises: [
            { name: 'Barbell Squat', sets: 4 },
            { name: 'Romanian Deadlift', sets: 3 },
            { name: 'Leg Press', sets: 3 },
            { name: 'Leg Extensions', sets: 3 },
            { name: 'Calf Raises', sets: 4 },
        ]
    },
    {
        id: 'full-body-1',
        name: 'Full Body',
        description: 'Complete workout for all major muscle groups.',
        exercises: [
            { name: 'Barbell Squat', sets: 3 },
            { name: 'Bench Press', sets: 3 },
            { name: 'Barbell Row', sets: 3 },
            { name: 'Overhead Press', sets: 3 },
            { name: 'Deadlift', sets: 2 },
        ]
    },
    {
        id: 'Arnold-split-chest-back',
        name: 'Arnold Split - Chest & Back',
        description: 'High volume antagonist superset style training.',
        exercises: [
            { name: 'Bench Press', sets: 4 },
            { name: 'Pull-Ups', sets: 4 },
            { name: 'Incline Press', sets: 4 },
            { name: 'T-Bar Row', sets: 4 },
            { name: 'Dumbbell Flys', sets: 3 },
            { name: 'Rear Delt Flys', sets: 3 },
        ]
    }
];

export const createExercisesFromPreset = (preset: PresetWorkout): Exercise[] => {
    return preset.exercises.map(ex => ({
        id: Math.random().toString(), // Helper to generate unique IDs
        name: ex.name,
        sets: Array.from({ length: ex.sets }).map(() => ({
            id: Math.random().toString(),
            reps: '',
            weight: '',
            completed: false
        }))
    }));
};
