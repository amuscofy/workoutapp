import React, { useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, Modal, FlatList, KeyboardAvoidingView, Platform, Keyboard, ActivityIndicator } from 'react-native';
import { Text, View } from '@/components/Themed';
import PremiumCard from '@/components/PremiumCard';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useWorkout, Exercise, Set } from '@/context/WorkoutContext';
import { useRouter } from 'expo-router';
import { WORKOUT_PRESETS, createExercisesFromPreset, PresetWorkout } from '@/constants/workoutPresets';

const PRESET_EXERCISES = [
    'Bench Press', 'Squat', 'Deadlift', 'Overhead Press',
    'Pull-ups', 'Barbell Row', 'Leg Press', 'Lunges',
    'Dumbbell Curls', 'Tricep Extensions', 'Lateral Raises', 'Face Pulls'
];

export default function TrackScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';
    const { addWorkout } = useWorkout();
    const router = useRouter();

    const [workoutName, setWorkoutName] = useState('New Workout');
    const [exercises, setExercises] = useState<Exercise[]>([]);

    const [modalVisible, setModalVisible] = useState(false);
    const [templateModalVisible, setTemplateModalVisible] = useState(false);
    const [customExercise, setCustomExercise] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const addSet = (exerciseId: string) => {
        setExercises(currentExercises =>
            currentExercises.map(ex => {
                if (ex.id === exerciseId) {
                    const newSet: Set = {
                        id: Math.random().toString(),
                        reps: '',
                        weight: '',
                        completed: false
                    };
                    return { ...ex, sets: [...ex.sets, newSet] };
                }
                return ex;
            })
        );
    };

    const toggleSetComplete = (exerciseId: string, setId: string) => {
        setExercises(currentExercises =>
            currentExercises.map(ex => {
                if (ex.id === exerciseId) {
                    return {
                        ...ex,
                        sets: ex.sets.map(s => s.id === setId ? { ...s, completed: !s.completed } : s)
                    };
                }
                return ex;
            })
        );
    };

    const updateSet = (exerciseId: string, setId: string, field: 'reps' | 'weight', value: string) => {
        setExercises(currentExercises =>
            currentExercises.map(ex => {
                if (ex.id === exerciseId) {
                    return {
                        ...ex,
                        sets: ex.sets.map(s => s.id === setId ? { ...s, [field]: value } : s)
                    };
                }
                return ex;
            })
        );
    };

    const checkAndAddExercise = (name: string) => {
        if (!name.trim()) return;

        const newExercise: Exercise = {
            id: Math.random().toString(),
            name: name.trim(),
            sets: [{ id: Math.random().toString(), reps: '', weight: '', completed: false }]
        };
        setExercises([...exercises, newExercise]);
        setModalVisible(false);
        setCustomExercise('');
    };

    const removeExercise = (exerciseId: string) => {
        setExercises(exercises.filter(ex => ex.id !== exerciseId));
    };

    const updateExerciseName = (id: string, name: string) => {
        setExercises(exercises.map(ex => ex.id === id ? { ...ex, name } : ex));
    };

    const loadPreset = (preset: PresetWorkout) => {
        setWorkoutName(preset.name);
        setExercises(createExercisesFromPreset(preset));
        setTemplateModalVisible(false);
    };

    const finishWorkout = () => {
        if (isSubmitting) return;
        setIsSubmitting(true);

        // Calculate total volume (weight * reps for all completed sets)
        let totalVolume = 0;
        exercises.forEach(ex => {
            ex.sets.forEach(s => {
                if (s.completed && s.weight && s.reps) {
                    totalVolume += Number(s.weight) * Number(s.reps);
                }
            });
        });

        addWorkout({
            id: Math.random().toString(),
            name: workoutName,
            date: new Date().toISOString(),
            duration: '45m', // Mock duration for now
            volume: totalVolume,
            exercises: exercises
        });

        // Clear state immediately to prevent duplicates even if button isn't disabled fast enough
        setExercises([]);
        setWorkoutName('New Workout');

        // Navigate immediately
        router.push('/(tabs)/history');

        // Reset submitting state after a delay (though component might unmount/remount)
        setTimeout(() => {
            setIsSubmitting(false);
        }, 1000);
    };

    const getIconForExercise = (name: string): keyof typeof MaterialCommunityIcons.glyphMap => {
        const n = name.toLowerCase();
        if (n.includes('bench') || n.includes('press') || n.includes('deadlift') || n.includes('squat')) return 'weight-lifter';
        if (n.includes('curl') || n.includes('pull') || n.includes('row') || n.includes('extension') || n.includes('raise')) return 'arm-flex';
        if (n.includes('leg') || n.includes('lunge')) return 'run';
        return 'dumbbell';
    };

    return (
        <View style={{ flex: 1 }}>
            <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={styles.contentContainer}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 15 }}>
                        <TextInput
                            style={[styles.headerTitle, { color: theme.text, maxWidth: '80%' }]}
                            value={workoutName}
                            onChangeText={setWorkoutName}
                            placeholder="Workout Name"
                            placeholderTextColor={isDark ? '#475569' : '#94a3b8'}
                        />
                        <FontAwesome name="pencil" size={20} color={isDark ? '#475569' : '#94a3b8'} style={{ marginLeft: 10 }} />
                    </View>
                    <TouchableOpacity onPress={() => setModalVisible(true)}>
                        <FontAwesome name="plus-circle" size={30} color={theme.tint} />
                    </TouchableOpacity>
                </View>

                {/* Empty State / Load Template Button */}
                {exercises.length === 0 && (
                    <View style={{ alignItems: 'center', marginTop: 30, marginBottom: 30 }}>
                        <Text style={{ color: '#9CA3AF', marginBottom: 20 }}>No exercises yet.</Text>
                        <TouchableOpacity
                            onPress={() => setTemplateModalVisible(true)}
                            style={{
                                flexDirection: 'row',
                                alignItems: 'center',
                                backgroundColor: isDark ? 'rgba(6, 182, 212, 0.1)' : '#ECFEFF',
                                paddingHorizontal: 20,
                                paddingVertical: 12,
                                borderRadius: 12,
                                borderWidth: 1,
                                borderColor: theme.tint,
                                borderStyle: 'dashed'
                            }}
                        >
                            <FontAwesome name="list-alt" size={18} color={theme.tint} style={{ marginRight: 10 }} />
                            <Text style={{ color: theme.tint, fontWeight: 'bold' }}>Load Workout Template</Text>
                        </TouchableOpacity>
                    </View>
                )}

                {exercises.map((exercise, index) => (
                    <View key={exercise.id} style={styles.exerciseContainer}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 }}>
                            <TextInput
                                style={[styles.exerciseTitle, { color: theme.text, flex: 1 }]}
                                value={exercise.name}
                                onChangeText={(text) => updateExerciseName(exercise.id, text)}
                            />
                            <TouchableOpacity onPress={() => removeExercise(exercise.id)} style={{ padding: 5 }}>
                                <FontAwesome name="trash-o" size={20} color="#ef4444" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.setHeaders}>
                            <Text style={[styles.setHeaderText, { width: 36 }]}>Set</Text>
                            <Text style={[styles.setHeaderText, { width: 70 }]}>lbs</Text>
                            <Text style={[styles.setHeaderText, { width: 70 }]}>Reps</Text>
                            <Text style={[styles.setHeaderText, { width: 40 }]}>✓</Text>
                        </View>

                        {exercise.sets.map((set, setIndex) => (
                            <View key={set.id} style={styles.setRow}>
                                <View style={[styles.setNumberBox, { backgroundColor: isDark ? '#334155' : '#e2e8f0' }]}>
                                    <Text style={[styles.setNumberText, { color: theme.text }]}>{setIndex + 1}</Text>
                                </View>
                                <View style={[styles.inputBox, { backgroundColor: isDark ? '#1e293b' : '#f1f5f9', borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0' }]}>
                                    <TextInput
                                        style={[styles.inputText, { color: theme.text }]}
                                        value={set.weight}
                                        onChangeText={(v) => updateSet(exercise.id, set.id, 'weight', v)}
                                        keyboardType="numeric"
                                        placeholder="0"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                                <View style={[styles.inputBox, { backgroundColor: isDark ? '#1e293b' : '#f1f5f9', borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0' }]}>
                                    <TextInput
                                        style={[styles.inputText, { color: theme.text }]}
                                        value={set.reps}
                                        onChangeText={(v) => updateSet(exercise.id, set.id, 'reps', v)}
                                        keyboardType="numeric"
                                        placeholder="0"
                                        placeholderTextColor="#9CA3AF"
                                    />
                                </View>
                                <TouchableOpacity
                                    style={[styles.checkButton, { backgroundColor: set.completed ? theme.success : (isDark ? '#334155' : '#e2e8f0') }]}
                                    onPress={() => toggleSetComplete(exercise.id, set.id)}
                                >
                                    <FontAwesome name="check" size={16} color={set.completed ? '#fff' : (isDark ? '#64748B' : '#94a3b8')} />
                                </TouchableOpacity>
                            </View>
                        ))}

                        <TouchableOpacity
                            style={[styles.addSetButton, { borderColor: theme.tint, backgroundColor: isDark ? 'rgba(6, 182, 212, 0.05)' : '#ECFEFF' }]}
                            onPress={() => addSet(exercise.id)}
                        >
                            <Text style={{ color: theme.tint, fontWeight: 'bold' }}>+ Add Set</Text>
                        </TouchableOpacity>
                    </View>
                ))}

                <TouchableOpacity
                    style={[styles.addExerciseButton, { borderColor: theme.tint }]}
                    onPress={() => setModalVisible(true)}
                >
                    <Text style={{ color: theme.tint, fontWeight: 'bold', fontSize: 16 }}>+ Add Exercise</Text>
                </TouchableOpacity>

            </ScrollView>

            <View style={[styles.finishButtonContainer, { backgroundColor: 'transparent' }]}>
                <TouchableOpacity
                    style={[styles.finishButton, { backgroundColor: theme.tint, opacity: isSubmitting ? 0.7 : 1 }]}
                    onPress={finishWorkout}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <Text style={styles.finishButtonText}>Finish Workout</Text>
                    )}
                </TouchableOpacity>
            </View>

            {/* Exercise Picker Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: isDark ? '#1e293b' : '#fff' }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: theme.text }]}>Add Exercise</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <FontAwesome name="close" size={24} color="#9CA3AF" />
                            </TouchableOpacity>
                        </View>

                        {/* Custom Input */}
                        <View style={[styles.customInputContainer, { backgroundColor: isDark ? '#0f172a' : '#f1f5f9', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
                            <TextInput
                                placeholder="Custom Exercise Name"
                                placeholderTextColor="#9CA3AF"
                                style={[styles.searchInput, { color: theme.text }]}
                                value={customExercise}
                                onChangeText={setCustomExercise}
                                onSubmitEditing={() => checkAndAddExercise(customExercise)}
                            />
                            <TouchableOpacity
                                onPress={() => checkAndAddExercise(customExercise)}
                                style={{ padding: 10, backgroundColor: theme.tint, borderRadius: 8, marginLeft: 10 }}
                            >
                                <FontAwesome name="plus" size={16} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <Text style={{ color: '#9CA3AF', marginBottom: 10, fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' }}>Popular Exercises</Text>

                        {/* Presets List */}
                        <FlatList
                            data={PRESET_EXERCISES}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.presetItem, { borderBottomColor: isDark ? '#333' : '#e2e8f0' }]}
                                    onPress={() => checkAndAddExercise(item)}
                                >
                                    <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9', justifyContent: 'center', alignItems: 'center', marginRight: 15 }}>
                                        <MaterialCommunityIcons name={getIconForExercise(item)} size={16} color={theme.text} />
                                    </View>
                                    <Text style={{ color: theme.text, fontSize: 16, fontWeight: '500' }}>{item}</Text>
                                    <FontAwesome name="plus" size={14} color={theme.tint} style={{ marginLeft: 'auto' }} />
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* Template Selection Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={templateModalVisible}
                onRequestClose={() => setTemplateModalVisible(false)}
            >
                <View style={[styles.modalOverlay]}>
                    <View style={[styles.modalContent, { backgroundColor: isDark ? '#1e293b' : '#fff', height: '60%' }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: theme.text }]}>Load Template</Text>
                            <TouchableOpacity onPress={() => setTemplateModalVisible(false)}>
                                <FontAwesome name="close" size={24} color="#9CA3AF" />
                            </TouchableOpacity>
                        </View>

                        <FlatList
                            data={WORKOUT_PRESETS}
                            keyExtractor={(item) => item.id}
                            contentContainerStyle={{ gap: 15 }}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={[styles.templateCard, { backgroundColor: isDark ? '#0f172a' : '#f8fafc', borderColor: isDark ? '#333' : '#e2e8f0' }]}
                                    onPress={() => loadPreset(item)}
                                >
                                    <View>
                                        <Text style={{ color: theme.text, fontSize: 18, fontWeight: 'bold', marginBottom: 4 }}>{item.name}</Text>
                                        <Text style={{ color: '#9CA3AF', fontSize: 14 }}>{item.description}</Text>
                                        <Text style={{ color: theme.tint, fontSize: 12, marginTop: 8, fontWeight: '600' }}>{item.exercises.length} Exercises including {item.exercises[0].name}</Text>
                                    </View>
                                    <FontAwesome name="angle-right" size={24} color="#9CA3AF" />
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    contentContainer: { padding: 20, paddingTop: 60, paddingBottom: 100 },
    headerTitle: { fontSize: 32, fontWeight: '800' },
    routineCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'transparent' },
    exerciseContainer: { marginTop: 25, backgroundColor: 'transparent', padding: 15, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)' },
    exerciseTitle: { fontSize: 20, fontWeight: 'bold' },
    setRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, backgroundColor: 'transparent' },
    setHeaders: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10, paddingHorizontal: 5 },
    setHeaderText: { color: '#64748B', fontSize: 12, fontWeight: '600', textAlign: 'center' },
    setNumberBox: { width: 36, height: 36, justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
    setNumberText: { fontWeight: 'bold', fontSize: 14 },
    inputBox: { width: 70, height: 40, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
    inputText: { fontSize: 18, fontWeight: '600', textAlign: 'center', width: '100%', height: '100%' },
    checkButton: { width: 40, height: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 8 },
    addSetButton: { alignItems: 'center', padding: 12, borderWidth: 1, borderRadius: 12, marginTop: 10, borderStyle: 'dashed' },
    addExerciseButton: { alignItems: 'center', padding: 15, borderWidth: 1, borderRadius: 16, marginTop: 25, borderStyle: 'dashed', marginBottom: 20 },
    finishButtonContainer: { position: 'absolute', bottom: 20, left: 20, right: 20 },
    finishButton: { borderRadius: 16, padding: 18, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
    finishButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
    modalOverlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.5)' },
    modalContent: { height: '80%', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    modalTitle: { fontSize: 24, fontWeight: 'bold' },
    customInputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, borderWidth: 1, borderRadius: 12, padding: 5 },
    searchInput: { flex: 1, height: 40, paddingHorizontal: 10, fontSize: 16 },
    presetItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1 },
    templateCard: { padding: 16, borderRadius: 16, borderWidth: 1, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }
});
