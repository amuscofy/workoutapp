export interface ExerciseData {
    id: string;
    name: string;
    muscleGroup: string;
    description: string;
    benefits: string[];
    type: 'Strength' | 'Hypertrophy' | 'Endurance' | 'Flexibility';
    image: any;
}

const MUSCLE_IMAGES = {
    Chest: require('@/assets/images/exercises/chest.png'),
    Back: require('@/assets/images/exercises/back.png'),
    Legs: require('@/assets/images/exercises/legs.png'),
    Shoulders: require('@/assets/images/exercises/shoulders.png'),
    Arms: require('@/assets/images/exercises/arms.png'),
    Core: require('@/assets/images/exercises/core.png'),
};

export const EXERCISES: ExerciseData[] = [
    // CHEST
    {
        id: 'chest_1',
        name: 'Barbell Bench Press',
        muscleGroup: 'Chest',
        description: 'The classic compound exercise for building upper body strength and muscle mass.',
        benefits: ['Builds overall chest mass', 'Increases upper body pushing strength', 'Engages triceps and shoulders'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Chest
    },
    {
        id: 'chest_2',
        name: 'Incline Dumbbell Press',
        muscleGroup: 'Chest',
        description: 'Targets the upper pectorals and shoulders, allowing for a greater range of motion than barbells.',
        benefits: ['Better upper chest activation', 'Corrects muscle imbalances', 'Less stress on rotator cuffs'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Chest
    },
    {
        id: 'chest_3',
        name: 'Cable Flyes',
        muscleGroup: 'Chest',
        description: 'Isolation movement providing constant tension on the chest muscles throughout the rep.',
        benefits: ['Constant tension on muscles', 'Great for inner chest definition', 'Reduced joint stress'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Chest
    },
    {
        id: 'chest_4',
        name: 'Push-ups',
        muscleGroup: 'Chest',
        description: 'Bodyweight staple that builds functional strength and core stability.',
        benefits: ['No equipment needed', 'Improves core stability', 'Functional pushing strength'],
        type: 'Endurance',
        image: MUSCLE_IMAGES.Chest
    },
    {
        id: 'chest_5',
        name: 'Dips',
        muscleGroup: 'Chest',
        description: 'Compound bodyweight exercise often called the "squat of the upper body".',
        benefits: ['Excellent for lower chest', 'Builds triceps mass', 'Functional strength'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Chest
    },

    // BACK
    {
        id: 'back_1',
        name: 'Deadlift',
        muscleGroup: 'Back',
        description: 'The king of compound lifts, engaging nearly every muscle in the posterior chain.',
        benefits: ['Builds total body strength', 'Strengthens lower back', 'Increases hip hinge power'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Back
    },
    {
        id: 'back_2',
        name: 'Pull-ups',
        muscleGroup: 'Back',
        description: 'Vertical pull exercise essential for building a wide back (lats).',
        benefits: ['Widness the back (V-taper)', 'Strengthens grip', 'Decompresses the spine'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Back
    },
    {
        id: 'back_3',
        name: 'Barbell Rows',
        muscleGroup: 'Back',
        description: 'Horizontal pulling movement for back thickness and strength.',
        benefits: ['Builds mid-back thickness', 'Improves posture', 'Carryover to bench press stability'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Back
    },
    {
        id: 'back_4',
        name: 'Lat Pulldowns',
        muscleGroup: 'Back',
        description: 'Machine alternative to pull-ups, allowing for controlled isolation of the latissimus dorsi.',
        benefits: ['Great for beginners', 'Controlled eccentric phase', 'Isolation of lats'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Back
    },
    {
        id: 'back_5',
        name: 'Single-Arm Dumbbell Row',
        muscleGroup: 'Back',
        description: 'Unilateral exercise allowing for a greater range of motion and focusing on one side at a time.',
        benefits: ['Corrects imbalances', 'Greater stretch on lats', 'Less lower back stress'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Back
    },

    // LEGS
    {
        id: 'legs_1',
        name: 'Barbell Back Squat',
        muscleGroup: 'Legs',
        description: 'The primary leg builder, hitting quads, hamstrings, and glutes.',
        benefits: ['Massive leg strength', 'Increases bone density', 'Systemic anabolic response'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Legs
    },
    {
        id: 'legs_2',
        name: 'Leg Press',
        muscleGroup: 'Legs',
        description: 'Machine exercise allowing for heavy loading with less spinal compression.',
        benefits: ['Focus on quads', 'Safety with heavy weights', 'No balance required'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Legs
    },
    {
        id: 'legs_3',
        name: 'Romanian Deadlift',
        muscleGroup: 'Legs',
        description: 'Hip-hinge movement targeting the hamstrings and glutes.',
        benefits: ['Builds hamstring mass', 'Improves hip mobility', 'Strengthens posterior chain'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Legs
    },
    {
        id: 'legs_4',
        name: 'Walking Lunges',
        muscleGroup: 'Legs',
        description: 'Dynamic movement that challenges balance and builds unilateral leg strength.',
        benefits: ['Functional mobility', 'Glute activation', 'Conditioning'],
        type: 'Endurance',
        image: MUSCLE_IMAGES.Legs
    },
    {
        id: 'legs_5',
        name: 'Calf Raises',
        muscleGroup: 'Legs',
        description: 'Isolation exercise for the gastrocnemius and soleus muscles.',
        benefits: ['Aesthetic calf development', 'Ankle stability', 'Explosive jumping power'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Legs
    },

    // SHOULDERS
    {
        id: 'shoulders_1',
        name: 'Overhead Press',
        muscleGroup: 'Shoulders',
        description: 'Compound vertical push establishing overhead stability and raw strength.',
        benefits: ['Total shoulder development', 'Core stability', 'Functional lifting strength'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Shoulders
    },
    {
        id: 'shoulders_2',
        name: 'Lateral Raises',
        muscleGroup: 'Shoulders',
        description: 'Isolation exercise targeting the medial deltoid for shoulder width.',
        benefits: ['Creates "capped" look', 'Widens physique', 'Isolation of side delt'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Shoulders
    },
    {
        id: 'shoulders_3',
        name: 'Face Pulls',
        muscleGroup: 'Shoulders',
        description: 'Corrective exercise for rear delts and rotator cuff health.',
        benefits: ['Postural correction', 'Rear delt growth', 'Rotator cuff health'],
        type: 'Endurance',
        image: MUSCLE_IMAGES.Shoulders
    },
    {
        id: 'shoulders_4',
        name: 'Arnold Press',
        muscleGroup: 'Shoulders',
        description: 'Dumbbell press allowing for a greater range of motion and hitting all three deltoid heads.',
        benefits: ['Time under tension', 'Hits all delt heads', 'Shoulder mobility'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Shoulders
    },

    // ARMS
    {
        id: 'arms_1',
        name: 'Barbell Curls',
        muscleGroup: 'Arms',
        description: 'Heavy bilateral movement for biceps mass.',
        benefits: ['Maximum loading', 'Overall biceps mass', 'Forearm strength'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Arms
    },
    {
        id: 'arms_2',
        name: 'Tricep Pushdowns',
        muscleGroup: 'Arms',
        description: 'Cable exercise targeting the lateral and medial heads of the triceps.',
        benefits: ['Constant tension', 'Lockout strength', 'Easy to drop-set'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Arms
    },
    {
        id: 'arms_3',
        name: 'Hammer Curls',
        muscleGroup: 'Arms',
        description: 'Neutral grip curl targeting the brachialis and brachioradialis.',
        benefits: ['Thickens arms (width)', 'Forearm development', 'Elbow health'],
        type: 'Strength',
        image: MUSCLE_IMAGES.Arms
    },
    {
        id: 'arms_4',
        name: 'Skullcrushers',
        muscleGroup: 'Arms',
        description: 'Extension movement targeting the long head of the triceps.',
        benefits: ['Massive tricep growth', 'Stretch under load', 'Upper arm size'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Arms
    },

    // CORE
    {
        id: 'core_1',
        name: 'Plank',
        muscleGroup: 'Core',
        description: 'Isometric hold for total core stability.',
        benefits: ['Spinal stability', 'Endurance', 'Postural alignment'],
        type: 'Endurance',
        image: MUSCLE_IMAGES.Core
    },
    {
        id: 'core_2',
        name: 'Hanging Leg Raises',
        muscleGroup: 'Core',
        description: 'Dynamic movement targeting the lower abdominals and hip flexors.',
        benefits: ['Lower abs definition', 'Hip mobility', 'Decompression'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Core
    },
    {
        id: 'core_3',
        name: 'Cable Woodchoppers',
        muscleGroup: 'Core',
        description: 'Rotational movement for obliques and functional power.',
        benefits: ['Rotational power', 'Oblique definition', 'Sports performance'],
        type: 'Hypertrophy',
        image: MUSCLE_IMAGES.Core
    }
];
