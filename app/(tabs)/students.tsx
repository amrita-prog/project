import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Camera, CircleCheck as CheckCircle, Clock, Search, Plus } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { apiService, Student, GradedResult } from '../../services/api';

interface StudentWithStatus extends Student {
  status: 'checked' | 'pending';
  lastChecked?: string;
  marks?: number;
}

export default function StudentsPage() {
  const router = useRouter();
  const [students, setStudents] = useState<StudentWithStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState<GradedResult[]>([]);

  useEffect(() => {
    loadStudents();
    loadResults();
  }, []);

  const loadStudents = async () => {
    try {
      const studentsData = await apiService.getStudents();
      setStudents(studentsData.map(student => ({
        ...student,
        status: 'pending' as const,
        lastChecked: undefined,
        marks: undefined,
      })));
    } catch (error) {
      Alert.alert('Error', 'Failed to load students');
    } finally {
      setLoading(false);
    }
  };

  const loadResults = async () => {
    try {
      const resultsData = await apiService.getResults();
      setResults(resultsData);
    } catch (error) {
      console.error('Failed to load results:', error);
    }
  };

  const getStudentStatus = (student: Student): StudentWithStatus => {
    const studentResult = results.find(result => result.student === student.id);
    if (studentResult) {
      return {
        ...student,
        status: 'checked' as const,
        lastChecked: new Date(studentResult.processed_at).toLocaleString(),
        marks: studentResult.total_marks,
      };
    }
    return {
      ...student,
      status: 'pending' as const,
      lastChecked: undefined,
      marks: undefined,
    };
  };

  const studentsWithStatus = students.map(getStudentStatus);

  const handleStudentPress = (student: StudentWithStatus) => {
    if (student.status === 'pending') {
      // For now, we'll need to create an exam first or select from existing exams
      Alert.alert(
        'Select Exam',
        'Please select an exam to scan for this student',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Select Exam', onPress: () => {
            // TODO: Navigate to exam selection or create a default exam
            router.push(`/camera-scanner?studentId=${student.id}&studentName=${student.full_name}`);
          }}
        ]
      );
    } else {
      // Show student details
      Alert.alert(
        'Student Details',
        `${student.full_name} (${student.roll_number})\nMarks: ${student.marks}/100\nChecked: ${student.lastChecked}`,
        [
          { text: 'Re-scan Paper', onPress: () => router.push(`/camera-scanner?studentId=${student.id}&studentName=${student.full_name}`) },
          { text: 'OK', style: 'cancel' }
        ]
      );
    }
  };

  const getStatusIcon = (status: string) => {
    return status === 'checked' ? (
      <CheckCircle size={20} color="#2ECC71" />
    ) : (
      <Clock size={20} color="#F59E0B" />
    );
  };

  const renderStudent = ({ item }: { item: StudentWithStatus }) => (
    <TouchableOpacity
      style={styles.studentCard}
      onPress={() => handleStudentPress(item)}
    >
      <View style={styles.studentInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {item.full_name.split(' ').map(n => n[0]).join('')}
          </Text>
        </View>
        <View style={styles.studentDetails}>
          <Text style={styles.studentName}>{item.full_name}</Text>
          <Text style={styles.rollNumber}>{item.roll_number}</Text>
          {item.status === 'checked' && (
            <Text style={styles.marksText}>Marks: {item.marks}/100</Text>
          )}
        </View>
      </View>
      <View style={styles.statusContainer}>
        {getStatusIcon(item.status)}
        <Text style={[
          styles.statusText,
          { color: item.status === 'checked' ? '#2ECC71' : '#F59E0B' }
        ]}>
          {item.status === 'checked' ? 'Checked' : 'Pending'}
        </Text>
        {item.status === 'pending' && (
          <View style={styles.cameraIcon}>
            <Camera size={16} color="#2ECC71" />
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const checkedCount = studentsWithStatus.filter(s => s.status === 'checked').length;
  const pendingCount = studentsWithStatus.filter(s => s.status === 'pending').length;

  if (loading) {
    return (
      <LinearGradient
        colors={['#0A1C0A', '#1A3D1A', '#0A1C0A']}
        style={styles.container}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading students...</Text>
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
        <View style={styles.header}>
          <Text style={styles.title}>Student List</Text>
          <TouchableOpacity style={styles.searchButton}>
            <Search size={24} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        <View style={styles.statsBar}>
          <View style={styles.stat}>
            <Text style={styles.statNumber}>{checkedCount}</Text>
            <Text style={styles.statLabel}>Checked</Text>
          </View>
          <View style={styles.stat}>
            <Text style={[styles.statNumber, { color: '#F59E0B' }]}>{pendingCount}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
        </View>

        <View style={styles.instructionCard}>
          <Camera size={20} color="#2ECC71" />
          <Text style={styles.instructionText}>
            Tap on any pending student to start camera scanning
          </Text>
        </View>

        <FlatList
          data={studentsWithStatus}
          renderItem={renderStudent}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />

        <TouchableOpacity style={styles.addButton}>
          <Plus size={24} color="#FFFFFF" />
        </TouchableOpacity>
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
  searchButton: {
    padding: 8,
  },
  statsBar: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 24,
    marginBottom: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ECC71',
  },
  statLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 4,
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(46, 204, 113, 0.1)',
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(46, 204, 113, 0.3)',
  },
  instructionText: {
    color: '#2ECC71',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  studentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#2ECC71',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  studentDetails: {
    flex: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  rollNumber: {
    fontSize: 14,
    color: '#9CA3AF',
    marginBottom: 2,
  },
  marksText: {
    fontSize: 12,
    color: '#2ECC71',
    fontWeight: '600',
  },
  statusContainer: {
    alignItems: 'center',
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cameraIcon: {
    marginTop: 4,
  },
  addButton: {
    position: 'absolute',
    right: 24,
    bottom: 100,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#2ECC71',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});