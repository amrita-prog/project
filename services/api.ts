import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://192.168.1.33:8000/api';

// Types
interface User {
  id: number;
  email: string;
  name: string;
}

interface Student {
  id: number;
  full_name: string;
  roll_number: string;
  created_at: string;
  updated_at: string;
}

interface Subject {
  id: number;
  name: string;
  code: string;
}

interface ExamTemplate {
  id: number;
  subject: Subject;
  exam_name: string;
  file: string;
  upload_date: string;
  file_type: string;
  file_size: number;
  question_count: number;
}

interface Exam {
  id: number;
  template: ExamTemplate;
  scheduled_at: string | null;
  status: string;
  created_at: string;
}

interface Scan {
  id: number;
  student: number;
  exam: number;
  image_file: string;
  status: 'queued' | 'processed' | 'failed';
  created_at: string;
}

interface GradedResult {
  id: number;
  student: number;
  exam: number;
  total_marks: number;
  per_question: Record<string, any>;
  processed_at: string;
}

interface AuthResponse {
  access: string;
  refresh: string;
}

interface ReportsOverview {
  total_students: number;
  papers_checked: number;
  pending: number;
  avg_marks: number;
}

interface SubjectReport {
  subject: string;
  avg_marks: number;
  total_students: number;
  checked: number;
}

interface RecentResult {
  student_name: string;
  subject: string;
  marks: number;
  time: string;
}

// API Service
class ApiService {
  private baseURL: string;
  private accessToken: string | null = null;

  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
    this.initializeToken();
  }

  private async initializeToken(): Promise<void> {
    this.accessToken = await this.getStoredToken();
  }

  private async getStoredToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('access_token');
    } catch (error) {
      console.error('Error getting stored token:', error);
      return null;
    }
  }

  private async setStoredToken(token: string): Promise<void> {
    try {
      await AsyncStorage.setItem('access_token', token);
    } catch (error) {
      console.error('Error setting stored token:', error);
    }
  }

  private async clearStoredToken(): Promise<void> {
    try {
      await AsyncStorage.removeItem('access_token');
    } catch (error) {
      console.error('Error clearing stored token:', error);
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (response.status === 401) {
      await this.clearStoredToken();
      this.accessToken = null;
      throw new Error('Unauthorized');
    }

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Auth endpoints
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      const response = await this.request<AuthResponse>('/auth/token', {
        method: 'POST',
        body: JSON.stringify({ username: email, password }),
      });
      this.accessToken = response.access;
      await this.setStoredToken(response.access);
      return response;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async register(fullName: string, email: string, password: string): Promise<User> {
    try {
      return await this.request<User>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ full_name: fullName, email, password }),
      });
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async getCurrentUser(): Promise<User> {
    try {
      return await this.request<User>('/me');
    } catch (error) {
      console.error('Get current user error:', error);
      throw error;
    }
  }

  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await this.getStoredToken();
      if (!token) {
        console.log('No token found');
        return false;
      }
      
      // Try to get current user to validate token
      await this.getCurrentUser();
      console.log('Token is valid');
      return true;
    } catch (error) {
      console.error('Authentication check error:', error);
      // If any error occurs, user is not authenticated
      await this.clearStoredToken();
      this.accessToken = null;
      return false;
    }
  }

  async refreshToken(refresh: string): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/token/refresh', {
      method: 'POST',
      body: JSON.stringify({ refresh }),
    });
    this.accessToken = response.access;
    await this.setStoredToken(response.access);
    return response;
  }

  async logout(): Promise<void> {
    this.accessToken = null;
    await this.clearStoredToken();
  }

  // Students endpoints
  async getStudents(search?: string): Promise<Student[]> {
    const params = search ? `?search=${encodeURIComponent(search)}` : '';
    return this.request<Student[]>(`/students/${params}`);
  }

  async createStudent(data: { full_name: string; roll_number: string }): Promise<Student> {
    return this.request<Student>('/students/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Templates endpoints
  async getTemplates(): Promise<ExamTemplate[]> {
    return this.request<ExamTemplate[]>('/templates/');
  }

  async createTemplate(data: FormData): Promise<ExamTemplate> {
    const url = `${this.baseURL}/templates/`;
    const headers: HeadersInit = {};
    
    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: data,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  // Exams endpoints
  async getExams(): Promise<Exam[]> {
    return this.request<Exam[]>('/exams/');
  }

  async createExam(data: { template_id: number; scheduled_at?: string }): Promise<Exam> {
    return this.request<Exam>('/exams/', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Scans endpoints
  async createScan(data: FormData): Promise<{ scan_id: number; status: string; message: string }> {
    const url = `${this.baseURL}/scans/`;
    const headers: HeadersInit = {};
    
    if (this.accessToken) {
      headers.Authorization = `Bearer ${this.accessToken}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: data,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.detail || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async getScan(scanId: number): Promise<Scan> {
    return this.request<Scan>(`/scans/${scanId}/`);
  }

  // Results endpoints
  async getResults(): Promise<GradedResult[]> {
    return this.request<GradedResult[]>('/results/');
  }

  async getResult(resultId: number): Promise<GradedResult> {
    return this.request<GradedResult>(`/results/${resultId}/`);
  }

  async getStudentResults(studentId: number): Promise<GradedResult[]> {
    return this.request<GradedResult[]>(`/students/${studentId}/results/`);
  }

  // Reports endpoints
  async getReportsOverview(): Promise<ReportsOverview> {
    return this.request<ReportsOverview>('/reports/overview');
  }

  async getReportsSubjects(): Promise<SubjectReport[]> {
    return this.request<SubjectReport[]>('/reports/subjects');
  }

  async getReportsRecent(): Promise<RecentResult[]> {
    return this.request<RecentResult[]>('/reports/recent');
  }

  // Subjects endpoints
  async getSubjects(): Promise<Subject[]> {
    return this.request<Subject[]>('/subjects/');
  }
}

export const apiService = new ApiService();
export type {
  User,
  Student,
  Subject,
  ExamTemplate,
  Exam,
  Scan,
  GradedResult,
  AuthResponse,
  ReportsOverview,
  SubjectReport,
  RecentResult,
}; 