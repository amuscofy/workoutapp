import React from 'react';
import { StyleSheet, SectionList, FlatList, TouchableOpacity, Alert, Platform } from 'react-native';
import { Text, View } from '@/components/Themed';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useWorkout, CompletedWorkout } from '@/context/WorkoutContext';

export default function HistoryScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const { history, deleteWorkout } = useWorkout();
    const isDark = colorScheme === 'dark';



    const confirmDelete = (id: string) => {
        if (Platform.OS === 'web') {
            if (window.confirm("Are you sure you want to delete this workout?")) {
                deleteWorkout(id);
            }
        } else {
            Alert.alert(
                "Delete Workout",
                "Are you sure you want to delete this workout?",
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Delete", style: "destructive", onPress: () => deleteWorkout(id) }
                ]
            );
        }
    };

    // Simple grouping component for now, or just FlatList if we want reverse chronological
    const renderItem = ({ item }: { item: CompletedWorkout }) => (
        <View style={[styles.itemContainer, { backgroundColor: isDark ? '#1e293b' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 5 }}>
                <Text style={[styles.itemTitle, { color: theme.text }]}>{item.name}</Text>
                <TouchableOpacity onPress={() => confirmDelete(item.id)} style={{ padding: 5 }}>
                    <FontAwesome name="trash-o" size={20} color="#ef4444" />
                </TouchableOpacity>
            </View>
            <View style={{ marginBottom: 10 }}>
                <Text style={{ color: '#9CA3AF', fontSize: 12 }}>{new Date(item.date).toLocaleDateString()}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 15 }}>
                    <FontAwesome name="clock-o" size={14} color="#9CA3AF" style={{ marginRight: 5 }} />
                    <Text style={{ color: '#9CA3AF' }}>{item.duration}</Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <FontAwesome name="cubes" size={14} color="#9CA3AF" style={{ marginRight: 5 }} />
                    <Text style={{ color: '#9CA3AF' }}>{item.volume} lbs</Text>
                </View>
            </View>
        </View>
    );

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>Workout History</Text>

            {history.length === 0 ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', opacity: 0.5 }}>
                    <FontAwesome name="history" size={64} color={theme.text} />
                    <Text style={{ color: theme.text, marginTop: 20, fontSize: 18 }}>No workouts finished yet.</Text>
                    <Text style={{ color: '#9CA3AF', marginTop: 10 }}>Go crish a workout!</Text>
                </View>
            ) : (
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={{ padding: 20 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 60 },
    headerTitle: { fontSize: 32, fontWeight: '800', marginLeft: 20, marginBottom: 20 },
    sectionHeader: { fontSize: 14, fontWeight: 'bold', marginTop: 20, marginBottom: 10, color: '#9CA3AF', marginLeft: 20, textTransform: 'uppercase' },
    itemContainer: { padding: 20, borderRadius: 16, marginBottom: 15, borderWidth: 1 },
    itemTitle: { fontSize: 18, fontWeight: 'bold' }
});
