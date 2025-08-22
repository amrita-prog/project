from django.shortcuts import render
from rest_framework import viewsets, permissions
from .models import Subject, ExamTemplate, Exam
from .serializers import SubjectSerializer, ExamTemplateSerializer, ExamSerializer


# Create your views here.


class SubjectViewSet(viewsets.ModelViewSet):
	permission_classes = [permissions.IsAuthenticated]
	queryset = Subject.objects.all().order_by('name')
	serializer_class = SubjectSerializer


class ExamTemplateViewSet(viewsets.ModelViewSet):
	permission_classes = [permissions.IsAuthenticated]
	queryset = ExamTemplate.objects.all().select_related('subject').order_by('-upload_date')
	serializer_class = ExamTemplateSerializer


class ExamViewSet(viewsets.ModelViewSet):
	permission_classes = [permissions.IsAuthenticated]
	queryset = Exam.objects.all().select_related('template', 'template__subject').order_by('-created_at')
	serializer_class = ExamSerializer
