import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { TrendingUp, Users, CircleCheck as CheckCircle, Clock, Award, Filter } from 'lucide-react-native';
import { apiService, ReportsOverview, SubjectReport, RecentResult } from '../../services/api';

export default function ReportsPage() {
  const [overview, setOverview] = useState<ReportsOverview | null>(null);
  const [subjects, setSubjects] = useState<SubjectReport[]>([]);
  const [recentChecked, setRecentChecked] = useState<RecentResult[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const [overviewData, subjectsData, recentData] = await Promise.all([
        apiService.getReportsOverview(),
        apiService.getReportsSubjects(),
        apiService.getReportsRecent(),
      ]);
      
      setOverview(overviewData);
      setSubjects(subjectsData);
      setRecentChecked(recentData);
    } catch (error) {
      Alert.alert('Error', 'Failed to load reports data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <LinearGradient
        colors={['#0A1C0A', '#1A3D1A', '#0A1C0A']}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading reports...</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#0A1C0A', '#1A3D1A', '#0A1C0A']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={styles.title}>Reports</Text>
            <TouchableOpacity style={styles.filterButton}>
              <Filter size={24} color="#9CA3AF" />
            </TouchableOpacity>
          </View>

          {overview && (
            <View style={styles.overviewSection}>
              <Text style={styles.sectionTitle}>Overview</Text>
              <View style={styles.statsGrid}>
                <View style={styles.statCard}>
                  <View style={styles.statIcon}>
                    <Users size={24} color="#2ECC71" />
                  </View>
                  <Text style={styles.statNumber}>{overview.total_students}</Text>
                  <Text style={styles.statLabel}>Total Students</Text>
                </View>
                <View style={styles.statCard}>
                  <View style={styles.statIcon}>
                    <CheckCircle size={24} color="#3B82F6" />
                  </View>
                  <Text style={styles.statNumber}>{overview.papers_checked}</Text>
                  <Text style={styles.statLabel}>Papers Checked</Text>
                </View>
                <View style={styles.statCard}>
                  <View style={styles.statIcon}>
                    <Clock size={24} color="#F59E0B" />
                  </View>
                  <Text style={styles.statNumber}>{overview.pending}</Text>
                  <Text style={styles.statLabel}>Pending</Text>
                </View>
                <View style={styles.statCard}>
                  <View style={styles.statIcon}>
                    <Award size={24} color="#8B5CF6" />
                  </View>
                  <Text style={styles.statNumber}>{overview.avg_marks}%</Text>
                  <Text style={styles.statLabel}>Avg. Marks</Text>
                </View>
              </View>
            </View>
          )}

          <View style={styles.performanceSection}>
            <Text style={styles.sectionTitle}>Performance Trends</Text>
            <View style={styles.trendCard}>
              <View style={styles.trendHeader}>
                <TrendingUp size={20} color="#2ECC71" />
                <Text style={styles.trendTitle}>This Week</Text>
              </View>
              <View style={styles.trendStats}>
                <View style={styles.trendStat}>
                  <Text style={styles.trendNumber}>+12%</Text>
                  <Text style={styles.trendText}>Completion Rate</Text>
                </View>
                <View style={styles.trendStat}>
                  <Text style={styles.trendNumber}>+5.2</Text>
                  <Text style={styles.trendText}>Avg. Score Increase</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.subjectsSection}>
            <Text style={styles.sectionTitle}>Subject Breakdown</Text>
            {subjects.map((subject, index) => (
              <View key={index} style={styles.subjectCard}>
                <View style={styles.subjectHeader}>
                  <Text style={styles.subjectName}>{subject.subject}</Text>
                  <Text style={styles.avgMarks}>{subject.avg_marks}% avg</Text>
                </View>
                <View style={styles.subjectProgress}>
                  <View 
                    style={[
                      styles.progressBar, 
                      { width: `${(subject.checked / subject.total_students) * 100}%` }
                    ]} 
                  />
                </View>
                <View style={styles.subjectFooter}>
                  <Text style={styles.progressText}>
                    {subject.checked}/{subject.total_students} checked
                  </Text>
                  <Text style={styles.completionRate}>
                    {Math.round((subject.checked / subject.total_students) * 100)}%
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.recentSection}>
            <Text style={styles.sectionTitle}>Recently Checked</Text>
            {recentChecked.map((student, index) => (
              <View key={index} style={styles.recentCard}>
                <View style={styles.recentInfo}>
                  <Text style={styles.studentName}>{student.student_name}</Text>
                  <Text style={styles.subjectText}>{student.subject}</Text>
                </View>
                <View style={styles.recentScore}>
                  <Text style={styles.scoreText}>{student.marks}%</Text>
                  <Text style={styles.timeText}>{student.time}</Text>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  filterButton: {
    padding: 8,
  },
  overviewSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statIcon: {
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  performanceSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  trendCard: {
    backgroundColor: 'rgba(46, 204, 113, 0.1)',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(46, 204, 113, 0.3)',
  },
  trendHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  trendTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ECC71',
    marginLeft: 8,
  },
  trendStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  trendStat: {
    alignItems: 'center',
  },
  trendNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2ECC71',
    marginBottom: 4,
  },
  trendText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  subjectsSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  subjectCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  avgMarks: {
    fontSize: 14,
    color: '#2ECC71',
    fontWeight: '600',
  },
  subjectProgress: {
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 2,
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2ECC71',
    borderRadius: 2,
  },
  subjectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  completionRate: {
    fontSize: 12,
    color: '#2ECC71',
    fontWeight: '600',
  },
  recentSection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  recentCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  recentInfo: {
    flex: 1,
  },
  studentName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subjectText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  recentScore: {
    alignItems: 'flex-end',
  },
  scoreText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2ECC71',
    marginBottom: 2,
  },
  timeText: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0A1C0A',
  },
  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});