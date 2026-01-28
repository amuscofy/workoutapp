import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, TouchableOpacity, Modal, TextInput, Vibration, ScrollView, Platform, Alert } from 'react-native';
import { Text, View } from '@/components/Themed';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const PRESET_TIMES = [
    { label: '30s', value: 30 },
    { label: '1m', value: 60 },
    { label: '1m 30s', value: 90 },
    { label: '2m', value: 120 },
    { label: '3m', value: 180 },
    { label: '5m', value: 300 },
];

export default function TimerScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';

    const [timeLeft, setTimeLeft] = useState(90); // Default 1m 30s
    const [initialTime, setInitialTime] = useState(90);
    const [isActive, setIsActive] = useState(false);
    const [customModalVisible, setCustomModalVisible] = useState(false);
    const [customMinutes, setCustomMinutes] = useState('');
    const [customSeconds, setCustomSeconds] = useState('');

    const intervalRef = useRef<any>(null);

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        // Timer finished
                        Vibration.vibrate(500);
                        setIsActive(false);
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        } else if (timeLeft === 0) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setIsActive(false);
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(initialTime);
    };

    const addTime = (seconds: number) => {
        setTimeLeft((prev) => prev + seconds);
        setInitialTime((prev) => prev + seconds); // Update initial time so reset goes back to this new total
    };

    const selectPreset = (seconds: number) => {
        setIsActive(false);
        setTimeLeft(seconds);
        setInitialTime(seconds);
    };

    const handleCustomSubmit = () => {
        const mins = parseInt(customMinutes) || 0;
        const secs = parseInt(customSeconds) || 0;
        const total = (mins * 60) + secs;

        if (total > 0) {
            selectPreset(total);
            setCustomModalVisible(false);
            setCustomMinutes('');
            setCustomSeconds('');
        }
    };

    const formatTime = (time: number) => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        return `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const progress = initialTime > 0 ? timeLeft / initialTime : 0;

    return (
        <ScrollView style={[styles.container, { backgroundColor: theme.background }]} contentContainerStyle={styles.contentContainer}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>Timer</Text>
            </View>

            {/* Timer Display */}
            <View style={styles.timerWrapper}>
                <View style={[styles.timerCircle, { borderColor: isActive ? theme.tint : (isDark ? '#334155' : '#e2e8f0'), shadowColor: theme.tint, shadowOpacity: isActive ? 0.3 : 0 }]}>
                    <Text style={[styles.timerText, { color: theme.text }]}>{formatTime(timeLeft)}</Text>
                    <Text style={{ color: '#9CA3AF', fontSize: 18, fontWeight: '600' }}>
                        {isActive ? 'Running' : (timeLeft === 0 ? 'Finished' : 'Paused')}
                    </Text>
                </View>
            </View>

            {/* Controls */}
            <View style={styles.controlsContainer}>
                <TouchableOpacity
                    style={[styles.controlButton, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9' }]}
                    onPress={resetTimer}
                >
                    <FontAwesome name="refresh" size={24} color={theme.text} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.mainButton, { backgroundColor: theme.tint }]}
                    onPress={toggleTimer}
                >
                    <FontAwesome name={isActive ? "pause" : "play"} size={32} color="#fff" style={{ marginLeft: isActive ? 0 : 5 }} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.controlButton, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9' }]}
                    onPress={() => addTime(30)}
                >
                    <Text style={{ color: theme.text, fontWeight: 'bold' }}>+30s</Text>
                </TouchableOpacity>
            </View>

            {/* Presets */}
            <Text style={[styles.sectionHeader, { color: '#9CA3AF' }]}>Quick Presets</Text>
            <View style={styles.presetsGrid}>
                {PRESET_TIMES.map((preset) => (
                    <TouchableOpacity
                        key={preset.label}
                        style={[
                            styles.presetButton,
                            {
                                backgroundColor: isDark ? '#1e293b' : '#fff',
                                borderColor: initialTime === preset.value ? theme.tint : (isDark ? '#333' : '#e2e8f0')
                            }
                        ]}
                        onPress={() => selectPreset(preset.value)}
                    >
                        <Text style={{
                            color: initialTime === preset.value ? theme.tint : theme.text,
                            fontWeight: initialTime === preset.value ? 'bold' : 'normal'
                        }}>
                            {preset.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                style={[
                    styles.presetButton,
                    {
                        width: '100%',
                        marginTop: 10,
                        backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9',
                        borderColor: isDark ? '#333' : '#e2e8f0',
                        flexDirection: 'row',
                        justifyContent: 'center',
                        gap: 10
                    }
                ]}
                onPress={() => setCustomModalVisible(true)}
            >
                <FontAwesome name="clock-o" size={20} color={theme.text} />
                <Text style={{ color: theme.text, fontWeight: 'bold' }}>Set Custom Time</Text>
            </TouchableOpacity>

            {/* Custom Time Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={customModalVisible}
                onRequestClose={() => setCustomModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: isDark ? '#1e293b' : '#fff' }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: theme.text }]}>Set Custom Time</Text>
                            <TouchableOpacity onPress={() => setCustomModalVisible(false)}>
                                <FontAwesome name="close" size={24} color="#9CA3AF" />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.inputRow}>
                            <View style={styles.inputGroup}>
                                <TextInput
                                    style={[styles.timeInput, { color: theme.text, borderColor: isDark ? '#333' : '#e2e8f0', backgroundColor: isDark ? '#0f172a' : '#f8fafc' }]}
                                    value={customMinutes}
                                    onChangeText={setCustomMinutes}
                                    keyboardType="numeric"
                                    placeholder="00"
                                    placeholderTextColor="#9CA3AF"
                                    maxLength={2}
                                />
                                <Text style={{ color: '#9CA3AF', marginTop: 5 }}>Min</Text>
                            </View>
                            <Text style={{ fontSize: 30, color: theme.text, marginBottom: 25 }}>:</Text>
                            <View style={styles.inputGroup}>
                                <TextInput
                                    style={[styles.timeInput, { color: theme.text, borderColor: isDark ? '#333' : '#e2e8f0', backgroundColor: isDark ? '#0f172a' : '#f8fafc' }]}
                                    value={customSeconds}
                                    onChangeText={setCustomSeconds}
                                    keyboardType="numeric"
                                    placeholder="00"
                                    placeholderTextColor="#9CA3AF"
                                    maxLength={2}
                                />
                                <Text style={{ color: '#9CA3AF', marginTop: 5 }}>Sec</Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={[styles.setButton, { backgroundColor: theme.tint }]}
                            onPress={handleCustomSubmit}
                        >
                            <Text style={styles.setButtonText}>Set Timer</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    contentContainer: { padding: 20, paddingTop: 60, paddingBottom: 40 },
    headerTitle: { fontSize: 32, fontWeight: '800' },
    timerWrapper: { alignItems: 'center', marginVertical: 40 },
    timerCircle: {
        width: 280,
        height: 280,
        borderRadius: 140,
        borderWidth: 6,
        justifyContent: 'center',
        alignItems: 'center',
        shadowOffset: { width: 0, height: 0 },
        shadowRadius: 20,
        elevation: 10
    },
    timerText: { fontSize: 72, fontWeight: 'bold', fontVariant: ['tabular-nums'], marginBottom: 5 },
    controlsContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-evenly', marginBottom: 40 },
    controlButton: { width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' },
    mainButton: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 5, elevation: 5 },
    sectionHeader: { fontSize: 13, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 15, marginLeft: 5 },
    presetsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
    presetButton: { width: '31%', paddingVertical: 15, borderRadius: 12, borderWidth: 1, alignItems: 'center', marginBottom: 10 },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
    modalContent: { borderRadius: 24, padding: 24 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
    modalTitle: { fontSize: 20, fontWeight: 'bold' },
    inputRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, marginBottom: 30 },
    inputGroup: { alignItems: 'center' },
    timeInput: { width: 80, height: 80, borderRadius: 16, borderWidth: 1, fontSize: 40, textAlign: 'center', fontWeight: 'bold' },
    setButton: { padding: 16, borderRadius: 16, alignItems: 'center' },
    setButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' }
});
