import React, { useState, useMemo } from 'react';
import { StyleSheet, Modal, ScrollView, TextInput, TouchableOpacity, Image, Dimensions, Alert, Platform } from 'react-native';
import { Text, View } from '@/components/Themed';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useProgress } from '@/context/ProgressContext';
import { useWorkout, CompletedWorkout } from '@/context/WorkoutContext';
import * as ImagePicker from 'expo-image-picker';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface ProgressModalProps {
    visible: boolean;
    onClose: () => void;
}

export default function ProgressModal({ visible, onClose }: ProgressModalProps) {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';

    const [activeTab, setActiveTab] = useState<'Analytics' | 'Body' | 'Photos'>('Analytics');
    const { history } = useWorkout();
    const { measurements, photos, addMeasurement, addPhoto, deletePhoto } = useProgress();

    // Body Stats Input State
    const [weight, setWeight] = useState('');
    const [chest, setChest] = useState('');

    const handleAddMeasurement = () => {
        if (!weight) return;
        addMeasurement({
            id: Date.now().toString(),
            date: new Date().toISOString().split('T')[0],
            weight,
            chest: chest || undefined
        });
        setWeight('');
        setChest('');
    };

    // Analytics Calculation: 1RM for Bench Press (Mocked for now, assumes 'Barbell Bench Press' exists)
    const oneRepMaxData = useMemo(() => {
        // Filter for a specific exercise to show a meaningful graph
        // In a real app, we'd add a dropdown. Defaulting to first found exercise type or specific one.
        const targetExercise = "Barbell Bench Press";

        const dataPoints = history.map(workout => {
            // Find the exercise
            const exercise = workout.exercises.find(e => e.name.toLowerCase().includes("bench"));
            if (!exercise) return null;

            // Calc best 1RM for this session: Weight * (1 + Reps/30)
            let best1RM = 0;
            exercise.sets.forEach(set => {
                const w = parseFloat(set.weight) || 0;
                const r = parseFloat(set.reps) || 0;
                const est = w * (1 + r / 30);
                if (est > best1RM) best1RM = est;
            });

            return { date: workout.date, value: best1RM };
        }).filter(item => item !== null && item.value > 0).reverse(); // Reverse to get chronological order if history is new-->old

        return dataPoints;
    }, [history]);

    const renderChart = (data: { date: string, value: number }[]) => {
        if (data.length === 0) return (
            <View style={[styles.chartContainer, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text style={{ color: '#9CA3AF' }}>No data available for charts yet.</Text>
            </View>
        );

        const maxVal = Math.max(...data.map(d => d.value));

        return (
            <View style={styles.chartContainer}>
                <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 150, paddingBottom: 10 }}>
                    {data.map((point, index) => (
                        <View key={index} style={{ alignItems: 'center', flex: 1 }}>
                            <View
                                style={{
                                    width: 12,
                                    height: (point.value / maxVal) * 120,
                                    backgroundColor: theme.tint,
                                    borderRadius: 4,
                                    minHeight: 4
                                }}
                            />
                            <Text style={{ color: '#666', fontSize: 10, marginTop: 4 }}>{point.date.slice(5)}</Text>
                        </View>
                    ))}
                </View>
                <Text style={{ textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginTop: 5 }}>Estimated 1RM (lbs) - Bench Press</Text>
            </View>
        );
    };

    const handlePickImage = async () => {
        // Request permission
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            alert('Sorry, we need camera roll permissions to make this work!');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 0.8,
        });

        if (!result.canceled) {
            const uri = result.assets[0].uri;
            addPhoto({
                id: Date.now().toString(),
                date: new Date().toISOString().split('T')[0],
                uri: uri
            });
        }
    };

    const confirmDeletePhoto = (id: string) => {
        if (Platform.OS === 'web') {
            if (window.confirm("Are you sure you want to delete this photo?")) {
                deletePhoto(id);
            }
        } else {
            Alert.alert(
                "Delete Photo",
                "Are you sure you want to delete this photo?",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => deletePhoto(id) }
                ]
            );
        }
    };

    return (
        <Modal animationType="slide" visible={visible} onRequestClose={onClose}>
            <View style={[styles.container, { backgroundColor: theme.background }]}>
                {/* Header */}
                <View style={[styles.header, { borderBottomColor: isDark ? '#333' : '#e2e8f0' }]}>
                    <Text style={[styles.headerTitle, { color: theme.text }]}>My Progress</Text>
                    <TouchableOpacity onPress={onClose} style={{ padding: 5 }}>
                        <FontAwesome name="close" size={24} color="#9CA3AF" />
                    </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    {['Analytics', 'Body', 'Photos'].map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[
                                styles.tabButton,
                                activeTab === tab && { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9' },
                                activeTab === tab && { borderBottomWidth: 3, borderBottomColor: theme.tint }
                            ]}
                            onPress={() => setActiveTab(tab as any)}
                        >
                            <Text style={[
                                styles.tabText,
                                { color: activeTab === tab ? theme.text : '#9CA3AF', fontWeight: activeTab === tab ? 'bold' : 'normal' }
                            ]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <ScrollView contentContainerStyle={styles.contentContainer}>
                    {activeTab === 'Analytics' && (
                        <View>
                            <View style={[styles.card, { backgroundColor: isDark ? '#1e293b' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
                                <Text style={[styles.cardTitle, { color: theme.text }]}>Strength Progression</Text>
                                {renderChart(oneRepMaxData)}
                            </View>

                            <View style={[styles.card, { backgroundColor: isDark ? '#1e293b' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0', marginTop: 20 }]}>
                                <Text style={[styles.cardTitle, { color: theme.text }]}>Stats Overview</Text>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 15, marginTop: 15 }}>
                                    <View style={{ width: '45%' }}>
                                        <Text style={{ color: '#9CA3AF', fontSize: 12 }}>Total Volume</Text>
                                        <Text style={{ color: theme.text, fontSize: 22, fontWeight: 'bold' }}>12.5k <Text style={{ fontSize: 14 }}>lbs</Text></Text>
                                    </View>
                                    <View style={{ width: '45%' }}>
                                        <Text style={{ color: '#9CA3AF', fontSize: 12 }}>Heaviest Lift</Text>
                                        <Text style={{ color: theme.text, fontSize: 22, fontWeight: 'bold' }}>225 <Text style={{ fontSize: 14 }}>lbs</Text></Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    )}

                    {activeTab === 'Body' && (
                        <View>
                            <View style={[styles.formContainer, { backgroundColor: isDark ? '#1e293b' : '#f8fafc' }]}>
                                <Text style={[styles.sectionHeader, { color: theme.text }]}>Log New Stats</Text>
                                <View style={{ flexDirection: 'row', gap: 10 }}>
                                    <TextInput
                                        placeholder="Weight (lbs)"
                                        placeholderTextColor="#9CA3AF"
                                        style={[styles.input, { color: theme.text, backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}
                                        value={weight}
                                        onChangeText={setWeight}
                                        keyboardType="numeric"
                                    />
                                    <TextInput
                                        placeholder="Chest (in)"
                                        placeholderTextColor="#9CA3AF"
                                        style={[styles.input, { color: theme.text, backgroundColor: isDark ? '#0f172a' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}
                                        value={chest}
                                        onChangeText={setChest}
                                        keyboardType="numeric"
                                    />
                                </View>
                                <TouchableOpacity style={[styles.saveButton, { backgroundColor: theme.tint }]} onPress={handleAddMeasurement}>
                                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Save Log</Text>
                                </TouchableOpacity>
                            </View>

                            <Text style={[styles.sectionHeader, { color: theme.text, marginTop: 20, marginBottom: 10 }]}>History</Text>
                            {measurements.map((entry) => (
                                <View key={entry.id} style={[styles.logItem, { backgroundColor: isDark ? '#1e293b' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
                                    <Text style={{ color: '#9CA3AF' }}>{entry.date}</Text>
                                    <View style={{ flexDirection: 'row', gap: 15 }}>
                                        <Text style={{ color: theme.text, fontWeight: 'bold' }}>{entry.weight} lbs</Text>
                                        {entry.chest && <Text style={{ color: theme.text }}>Chest: {entry.chest}"</Text>}
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}

                    {activeTab === 'Photos' && (
                        <View>
                            <TouchableOpacity
                                onPress={handlePickImage}
                                style={[styles.uploadButton, { borderColor: theme.tint, backgroundColor: isDark ? 'rgba(6, 182, 212, 0.1)' : '#ECFEFF' }]}
                            >
                                <FontAwesome name="camera" size={24} color={theme.tint} />
                                <Text style={{ color: theme.tint, fontWeight: 'bold', marginTop: 5 }}>Add Progress Photo</Text>
                            </TouchableOpacity>

                            <View style={styles.photoGrid}>
                                {photos.map((photo) => (
                                    <TouchableOpacity
                                        key={photo.id}
                                        style={styles.photoContainer}
                                        onLongPress={() => confirmDeletePhoto(photo.id)}
                                        activeOpacity={0.8}
                                    >
                                        <Image source={{ uri: photo.uri }} style={styles.photoPlaceholder} />
                                        <Text style={{ color: '#9CA3AF', fontSize: 12, marginTop: 5 }}>{photo.date}</Text>
                                    </TouchableOpacity>
                                ))}

                                {photos.length === 0 && (
                                    <View style={{ width: '100%', alignItems: 'center', marginTop: 20 }}>
                                        <Text style={{ color: '#9CA3AF' }}>No photos yet. Start your timeline!</Text>
                                    </View>
                                )}
                            </View>
                        </View>
                    )}
                </ScrollView>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 50 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 15, borderBottomWidth: 1 },
    headerTitle: { fontSize: 24, fontWeight: 'bold' },
    tabsContainer: { flexDirection: 'row', marginTop: 10 },
    tabButton: { flex: 1, paddingVertical: 15, alignItems: 'center' },
    tabText: { fontSize: 16 },
    contentContainer: { padding: 20 },
    card: { padding: 20, borderRadius: 16, borderWidth: 1 },
    cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
    chartContainer: { marginTop: 10 },
    input: { flex: 1, height: 50, borderRadius: 12, borderWidth: 1, paddingHorizontal: 15 },
    formContainer: { padding: 20, borderRadius: 16 },
    saveButton: { marginTop: 15, height: 50, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    sectionHeader: { fontSize: 18, fontWeight: 'bold' },
    logItem: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderRadius: 12, borderWidth: 1, marginBottom: 10 },
    uploadButton: { height: 120, borderRadius: 16, borderWidth: 2, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    photoGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 15 },
    photoContainer: { width: '47%', marginBottom: 15 },
    photoPlaceholder: { width: '100%', height: 150, borderRadius: 12, justifyContent: 'center', alignItems: 'center' }
});
