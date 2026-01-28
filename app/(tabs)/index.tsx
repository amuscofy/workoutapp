import React, { useMemo, useState } from 'react';
import { StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, View } from '@/components/Themed';
import PremiumCard from '@/components/PremiumCard';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Link, useRouter } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';
import { useWorkout } from '@/context/WorkoutContext';
import { EXERCISES } from '@/constants/exercises';
import ProgressModal from '@/components/ProgressModal';

export default function DashboardScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const theme = Colors[colorScheme ?? 'light'];
  const isDark = colorScheme === 'dark';

  const { history } = useWorkout();
  const [progressModalVisible, setProgressModalVisible] = useState(false);

  // Metrics Calculation
  const stats = useMemo(() => {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay())); // Start of week (Sunday)
    startOfWeek.setHours(0, 0, 0, 0);

    const workoutsThisWeek = history.filter(w => new Date(w.date) >= startOfWeek).length;
    const weeklyGoal = 4;
    const progress = Math.min(workoutsThisWeek / weeklyGoal, 1);

    const totalVolume = history.reduce((acc, curr) => acc + curr.volume, 0);
    const totalWorkouts = history.length;

    return {
      workoutsThisWeek,
      weeklyGoal,
      progress,
      totalVolume,
      totalWorkouts,
      exerciseCount: EXERCISES.length
    };
  }, [history]);

  const formatVolume = (vol: number) => {
    if (vol >= 1000000) return `${(vol / 1000000).toFixed(1)}M`;
    if (vol >= 1000) return `${(vol / 1000).toFixed(1)}k`;
    return vol.toString();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={[styles.header, { backgroundColor: 'transparent' }]}>
        <View style={{ backgroundColor: 'transparent' }}>
          <Text style={[styles.greeting, { color: theme.text }]}>Welcome Back,</Text>
          <Text style={[styles.username, { color: theme.tint }]}>Athlete</Text>
        </View>
        <TouchableOpacity style={[styles.profileButton, { borderColor: isDark ? '#333' : '#ddd' }]}>
          <FontAwesome name="user" size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      {/* Weekly Goal Widget */}
      <View style={[styles.goalContainer, { backgroundColor: isDark ? theme.secondary : '#fff' }]}>
        <View style={styles.goalHeader}>
          <Text style={{ color: theme.text, fontWeight: 'bold', fontSize: 16 }}>Weekly Goal</Text>
          <Text style={{ color: theme.tint, fontWeight: 'bold' }}>{stats.workoutsThisWeek} / {stats.weeklyGoal} Workouts</Text>
        </View>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${stats.progress * 100}%`, backgroundColor: theme.tint }]} />
        </View>
        <Text style={{ color: '#9CA3AF', fontSize: 12, marginTop: 10 }}>
          {stats.progress >= 1 ? "You crushed it! 🏆" : "Keep pushing, you're doing great. 🔥"}
        </Text>
      </View>

      {/* Main Action: Start Workout */}
      <Link href="/(tabs)/track" asChild>
        <TouchableOpacity activeOpacity={0.8}>
          <PremiumCard colors={['#3B82F6', '#2563EB']} style={styles.mainCard}>
            <View style={{ backgroundColor: 'transparent', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ backgroundColor: 'transparent' }}>
                <Text style={styles.cardTitle}>Start Workout</Text>
                <Text style={styles.cardSubtitle}>
                  {history.length > 0 ? `Last: ${history[0].name}` : "Log your first session"}
                </Text>
              </View>
              <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center' }}>
                <FontAwesome name="play" size={24} color="#fff" style={{ marginLeft: 4 }} />
              </View>
            </View>
          </PremiumCard>
        </TouchableOpacity>
      </Link>

      {/* Stats Row */}
      <View style={[styles.row, { backgroundColor: 'transparent' }]}>
        <View style={[styles.halfCard, { backgroundColor: 'transparent' }]}>
          <PremiumCard colors={isDark ? ['#1e293b', '#0f172a'] : ['#fff', '#f0f9ff']} style={{ height: 160, justifyContent: 'space-between', borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0' }}>
            <View style={{ backgroundColor: 'transparent' }}>
              <View style={{ alignSelf: 'flex-start', padding: 8, borderRadius: 10, backgroundColor: isDark ? 'rgba(245, 158, 11, 0.1)' : '#FFFBEB' }}>
                <FontAwesome name="trophy" size={20} color="#F59E0B" />
              </View>
              <Text style={[styles.statValue, { color: theme.text }]}>{stats.totalWorkouts}</Text>
              <Text style={[styles.statLabel, { color: '#9CA3AF' }]}>Total Sessions</Text>
            </View>
          </PremiumCard>
        </View>
        <View style={[styles.halfCard, { backgroundColor: 'transparent' }]}>
          <PremiumCard colors={isDark ? ['#1e293b', '#0f172a'] : ['#fff', '#f0f9ff']} style={{ height: 160, justifyContent: 'space-between', borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0' }}>
            <View style={{ backgroundColor: 'transparent' }}>
              <View style={{ alignSelf: 'flex-start', padding: 8, borderRadius: 10, backgroundColor: isDark ? 'rgba(16, 185, 129, 0.1)' : '#ECFDF5' }}>
                <FontAwesome name="line-chart" size={20} color="#10B981" />
              </View>
              <Text style={[styles.statValue, { color: theme.text }]}>{formatVolume(stats.totalVolume)}</Text>
              <Text style={[styles.statLabel, { color: '#9CA3AF' }]}>Volume (lbs)</Text>
            </View>
          </PremiumCard>
        </View>
      </View>

      {/* Progress Widget */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => setProgressModalVisible(true)}
        style={{ marginBottom: 25 }}
      >
        <PremiumCard colors={isDark ? ['#1e293b', '#1e293b'] : ['#fff', '#fff']} style={{ padding: 20, borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ backgroundColor: 'transparent', flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ width: 50, height: 50, borderRadius: 25, backgroundColor: isDark ? 'rgba(139, 92, 246, 0.1)' : '#F5F3FF', justifyContent: 'center', alignItems: 'center', marginRight: 15 }}>
              <FontAwesome name="line-chart" size={20} color={isDark ? '#a78bfa' : '#7c3aed'} />
            </View>
            <View style={{ backgroundColor: 'transparent' }}>
              <Text style={[styles.cardTitle, { color: theme.text, fontSize: 18, marginBottom: 2 }]}>My Progress</Text>
              <Text style={[styles.cardSubtitle, { color: '#9CA3AF', fontSize: 14 }]}>Weight, Photos & Analytics</Text>
            </View>
          </View>
          <FontAwesome name="angle-right" size={24} color="#9CA3AF" />
        </PremiumCard>
      </TouchableOpacity>

      <ProgressModal visible={progressModalVisible} onClose={() => setProgressModalVisible(false)} />

      {/* Quick Access */}
      <Text style={[styles.sectionTitle, { color: theme.text }]}>Quick Access</Text>

      <Link href="/(tabs)/timer" asChild>
        <TouchableOpacity activeOpacity={0.7}>
          <PremiumCard colors={isDark ? ['#1e293b', '#1e293b'] : ['#fff', '#fff']} style={{ borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0' }}>
            <View style={{ backgroundColor: 'transparent', flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 50, height: 50, borderRadius: 15, backgroundColor: isDark ? 'rgba(6, 182, 212, 0.1)' : '#ECFEFF', justifyContent: 'center', alignItems: 'center', marginRight: 15 }}>
                <FontAwesome name="hourglass-half" size={24} color={theme.tint} />
              </View>
              <View style={{ backgroundColor: 'transparent' }}>
                <Text style={[styles.cardTitle, { color: theme.text, fontSize: 18, marginBottom: 2 }]}>Rest Timer</Text>
                <Text style={[styles.cardSubtitle, { color: '#9CA3AF', fontSize: 14 }]}>Custom intervals</Text>
              </View>
              <FontAwesome name="angle-right" size={24} color="#9CA3AF" style={{ marginLeft: 'auto' }} />
            </View>
          </PremiumCard>
        </TouchableOpacity>
      </Link>

      <Link href="/(tabs)/library" asChild>
        <TouchableOpacity activeOpacity={0.7}>
          <PremiumCard colors={isDark ? ['#1e293b', '#1e293b'] : ['#fff', '#fff']} style={{ borderWidth: 1, borderColor: isDark ? '#333' : '#e2e8f0' }}>
            <View style={{ backgroundColor: 'transparent', flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: 50, height: 50, borderRadius: 15, backgroundColor: isDark ? 'rgba(139, 92, 246, 0.1)' : '#F5F3FF', justifyContent: 'center', alignItems: 'center', marginRight: 15 }}>
                <FontAwesome name="book" size={24} color={isDark ? '#a78bfa' : '#7c3aed'} />
              </View>
              <View style={{ backgroundColor: 'transparent' }}>
                <Text style={[styles.cardTitle, { color: theme.text, fontSize: 18, marginBottom: 2 }]}>Exercise Library</Text>
                <Text style={[styles.cardSubtitle, { color: '#9CA3AF', fontSize: 14 }]}>Browse {stats.exerciseCount}+ moves</Text>
              </View>
              <FontAwesome name="angle-right" size={24} color="#9CA3AF" style={{ marginLeft: 'auto' }} />
            </View>
          </PremiumCard>
        </TouchableOpacity>
      </Link>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: {
    fontSize: 16,
    opacity: 0.7,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  username: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  profileButton: {
    padding: 5,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  goalContainer: {
    marginBottom: 25,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  progressBar: {
    height: 10,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.1)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 5,
  },
  mainCard: {
    marginBottom: 20,
    paddingVertical: 35,
    paddingHorizontal: 25,
    borderRadius: 24,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  cardSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '500',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  halfCard: {
    width: '48%',
  },
  statValue: {
    fontSize: 36,
    fontWeight: '900',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 5,
  },
});
