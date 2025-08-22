import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FileText, Upload, Calendar, Eye, Plus, Download } from 'lucide-react-native';

interface ExamTemplate {
  id: string;
  subject: string;
  examName: string;
  uploadDate: string;
  fileType: 'PDF' | 'DOC' | 'TXT';
  fileSize: string;
  questionCount: number;
}

export default function TemplatesPage() {
  const [templates] = useState<ExamTemplate[]>([
    {
      id: '1',
      subject: 'Mathematics',
      examName: 'Mid-term Exam 2024',
      uploadDate: '2024-01-15',
      fileType: 'PDF',
      fileSize: '2.4 MB',
      questionCount: 25,
    },
    {
      id: '2',
      subject: 'Physics',
      examName: 'Chapter 1-3 Test',
      uploadDate: '2024-01-12',
      fileType: 'PDF',
      fileSize: '1.8 MB',
      questionCount: 20,
    },
    {
      id: '3',
      subject: 'Chemistry',
      examName: 'Organic Chemistry Quiz',
      uploadDate: '2024-01-10',
      fileType: 'DOC',
      fileSize: '1.2 MB',
      questionCount: 15,
    },
    {
      id: '4',
      subject: 'Biology',
      examName: 'Cell Biology Exam',
      uploadDate: '2024-01-08',
      fileType: 'PDF',
      fileSize: '3.1 MB',
      questionCount: 30,
    },
  ]);

  const handleTemplatePress = (template: ExamTemplate) => {
    Alert.alert(
      'Template Actions',
      `${template.subject} - ${template.examName}`,
      [
        { text: 'View Template', onPress: () => console.log('View template') },
        { text: 'Download', onPress: () => console.log('Download template') },
        { text: 'Edit', onPress: () => console.log('Edit template') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const getFileIcon = (fileType: string) => {
    return <FileText size={20} color="#3B82F6" />;
  };

  const getSubjectColor = (subject: string) => {
    const colors: { [key: string]: string } = {
      Mathematics: '#2ECC71',
      Physics: '#3B82F6',
      Chemistry: '#F59E0B',
      Biology: '#8B5CF6',
    };
    return colors[subject] || '#6B7280';
  };

  const renderTemplate = ({ item }: { item: ExamTemplate }) => (
    <TouchableOpacity
      style={styles.templateCard}
      onPress={() => handleTemplatePress(item)}
    >
      <View style={styles.templateHeader}>
        <View style={[styles.subjectBadge, { backgroundColor: `${getSubjectColor(item.subject)}20` }]}>
          <Text style={[styles.subjectText, { color: getSubjectColor(item.subject) }]}>
            {item.subject}
          </Text>
        </View>
        <TouchableOpacity style={styles.actionButton}>
          <Eye size={16} color="#9CA3AF" />
        </TouchableOpacity>
      </View>

      <Text style={styles.examName}>{item.examName}</Text>
      
      <View style={styles.templateDetails}>
        <View style={styles.detailRow}>
          {getFileIcon(item.fileType)}
          <Text style={styles.fileInfo}>{item.fileType} • {item.fileSize}</Text>
        </View>
        
        <View style={styles.detailRow}>
          <Calendar size={16} color="#9CA3AF" />
          <Text style={styles.dateText}>{item.uploadDate}</Text>
        </View>
      </View>

      <View style={styles.templateFooter}>
        <Text style={styles.questionCount}>{item.questionCount} Questions</Text>
        <TouchableOpacity style={styles.downloadButton}>
          <Download size={16} color="#2ECC71" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#0A1C0A', '#1A3D1A', '#0A1C0A']}
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Exam Templates</Text>
          <TouchableOpacity style={styles.uploadButton}>
            <Upload size={24} color="#2ECC71" />
          </TouchableOpacity>
        </View>

        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{templates.length}</Text>
            <Text style={styles.statLabel}>Total Templates</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{new Set(templates.map(t => t.subject)).size}</Text>
            <Text style={styles.statLabel}>Subjects</Text>
          </View>
        </View>

        <View style={styles.instructionCard}>
          <Upload size={20} color="#3B82F6" />
          <Text style={styles.instructionText}>
            Upload model answers to enable automatic grading
          </Text>
        </View>

        <FlatList
          data={templates}
          renderItem={renderTemplate}
          keyExtractor={(item) => item.id}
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
  uploadButton: {
    padding: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    gap: 16,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2ECC71',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(59, 130, 246, 0.3)',
  },
  instructionText: {
    color: '#3B82F6',
    fontSize: 14,
    marginLeft: 12,
    flex: 1,
  },
  listContainer: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  templateCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  templateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  subjectBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  subjectText: {
    fontSize: 12,
    fontWeight: '600',
  },
  actionButton: {
    padding: 4,
  },
  examName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 16,
  },
  templateDetails: {
    gap: 8,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  fileInfo: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  dateText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  templateFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  questionCount: {
    fontSize: 14,
    color: '#2ECC71',
    fontWeight: '600',
  },
  downloadButton: {
    padding: 8,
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
});