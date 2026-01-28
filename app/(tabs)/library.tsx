import React, { useState, useMemo } from 'react';
import { StyleSheet, TextInput, SectionList, TouchableOpacity, Modal, ScrollView, Platform, Image } from 'react-native';
import { Text, View } from '@/components/Themed';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { EXERCISES, ExerciseData } from '@/constants/exercises';

export default function LibraryScreen() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme ?? 'light'];
    const isDark = colorScheme === 'dark';

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedExercise, setSelectedExercise] = useState<ExerciseData | null>(null);

    // Group exercises by Muscle Group dynamically
    const sections = useMemo(() => {
        const filtered = EXERCISES.filter(ex =>
            ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ex.muscleGroup.toLowerCase().includes(searchQuery.toLowerCase())
        );

        const groups = filtered.reduce((acc, exercise) => {
            const group = exercise.muscleGroup;
            if (!acc[group]) {
                acc[group] = [];
            }
            acc[group].push(exercise);
            return acc;
        }, {} as Record<string, ExerciseData[]>);

        return Object.keys(groups).sort().map(title => ({
            title,
            data: groups[title]
        }));
    }, [searchQuery]);

    return (
        <View style={[styles.container, { backgroundColor: theme.background }]}>
            <View style={{ paddingTop: 60, paddingHorizontal: 20 }}>
                <Text style={[styles.headerTitle, { color: theme.text }]}>Exercise Library</Text>

                {/* Search Bar */}
                <View style={[styles.searchContainer, { backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f1f5f9' }]}>
                    <FontAwesome name="search" size={18} color="#9CA3AF" />
                    <TextInput
                        placeholder="Search exercises..."
                        placeholderTextColor="#9CA3AF"
                        style={[styles.searchInput, { color: theme.text }]}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <FontAwesome name="times-circle" size={18} color="#9CA3AF" />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            <SectionList
                sections={sections}
                keyExtractor={(item) => item.id}
                contentContainerStyle={{ padding: 20, paddingBottom: 100 }}
                stickySectionHeadersEnabled={false}
                renderItem={({ item }) => (
                    <TouchableOpacity activeOpacity={0.7} onPress={() => setSelectedExercise(item)}>
                        <View style={[styles.itemContainer, { backgroundColor: isDark ? '#1e293b' : '#fff', borderColor: isDark ? '#333' : '#e2e8f0' }]}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
                                <View style={[
                                    styles.avatar,
                                    { backgroundColor: isDark ? 'rgba(6, 182, 212, 0.1)' : '#ECFEFF' }
                                ]}>
                                    <FontAwesome name="bolt" size={18} color={theme.tint} />
                                </View>
                                <View style={{ marginLeft: 15, flex: 1 }}>
                                    <Text style={[styles.itemText, { color: theme.text }]} numberOfLines={1}>{item.name}</Text>
                                    <Text style={{ color: '#9CA3AF', fontSize: 12, marginTop: 2 }}>{item.type} • {item.muscleGroup}</Text>
                                </View>
                            </View>
                            <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: isDark ? 'rgba(255,255,255,0.05)' : '#f8fafc', justifyContent: 'center', alignItems: 'center' }}>
                                <FontAwesome name="info" size={12} color="#9CA3AF" />
                            </View>
                        </View>
                    </TouchableOpacity>
                )}
                renderSectionHeader={({ section: { title } }) => (
                    <Text style={[styles.sectionHeader, { color: theme.text }]}>{title}</Text>
                )}
                ListEmptyComponent={
                    <View style={{ alignItems: 'center', marginTop: 50 }}>
                        <Text style={{ color: '#9CA3AF' }}>No exercises found.</Text>
                    </View>
                }
            />

            {/* Detail Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={!!selectedExercise}
                onRequestClose={() => setSelectedExercise(null)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: isDark ? '#1e293b' : '#fff', maxHeight: '95%' }]}>
                        {selectedExercise && (
                            <>
                                <View style={{ paddingBottom: 5 }}>
                                    <Image
                                        source={selectedExercise.image}
                                        style={{ width: '100%', height: 200, borderRadius: 16, marginBottom: 10 }}
                                        resizeMode="cover"
                                    />

                                    <View style={styles.modalHeader}>
                                        <View>
                                            <Text style={[styles.modalTitle, { color: theme.text }]}>{selectedExercise.name}</Text>
                                            <Text style={{ color: theme.tint, fontWeight: 'bold' }}>{selectedExercise.muscleGroup}</Text>
                                        </View>
                                        <TouchableOpacity onPress={() => setSelectedExercise(null)} style={{ padding: 5 }}>
                                            <FontAwesome name="close" size={24} color="#9CA3AF" />
                                        </TouchableOpacity>
                                    </View>
                                </View>

                                <ScrollView showsVerticalScrollIndicator={false}>
                                    <View style={[styles.badge, { backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : '#f1f5f9', alignSelf: 'flex-start', marginBottom: 15 }]}>
                                        <Text style={{ color: theme.text, fontSize: 12, fontWeight: 'bold' }}>{selectedExercise.type}</Text>
                                    </View>

                                    <Text style={[styles.sectionTitle, { color: theme.text }]}>Description</Text>
                                    <Text style={[styles.description, { color: isDark ? '#cbd5e1' : '#475569' }]}>
                                        {selectedExercise.description}
                                    </Text>

                                    <Text style={[styles.sectionTitle, { color: theme.text, marginTop: 20 }]}>Benefits</Text>
                                    {selectedExercise.benefits.map((benefit, index) => (
                                        <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                                            <FontAwesome name="check-circle" size={16} color={theme.tint} style={{ marginRight: 10 }} />
                                            <Text style={{ color: isDark ? '#cbd5e1' : '#475569', fontSize: 15 }}>{benefit}</Text>
                                        </View>
                                    ))}
                                </ScrollView>

                                <TouchableOpacity
                                    style={[styles.closeButton, { backgroundColor: theme.tint }]}
                                    onPress={() => setSelectedExercise(null)}
                                >
                                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Got it</Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    headerTitle: { fontSize: 32, fontWeight: '800', marginBottom: 15 },
    searchContainer: { marginBottom: 10, flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 16 },
    searchInput: { marginLeft: 10, flex: 1, fontSize: 16 },
    itemContainer: { padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, borderRadius: 16, borderWidth: 1 },
    itemText: { fontSize: 16, fontWeight: '600' },
    sectionHeader: { fontSize: 14, fontWeight: 'bold', marginTop: 20, marginBottom: 15, textTransform: 'uppercase', letterSpacing: 1, opacity: 0.8 },
    avatar: { width: 40, height: 40, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
    modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
    modalContent: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24 },
    modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 5 },
    modalTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 2 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
    description: { fontSize: 16, lineHeight: 24 },
    badge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 6 },
    closeButton: { marginTop: 30, padding: 16, borderRadius: 16, alignItems: 'center', marginBottom: Platform.OS === 'ios' ? 20 : 0 }
});
