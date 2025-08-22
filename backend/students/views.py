from django.shortcuts import render
from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from .models import Student
from .serializers import StudentSerializer


# Create your views here.

class StudentViewSet(viewsets.ModelViewSet):
	permission_classes = [IsAuthenticated]
	queryset = Student.objects.all().order_by('full_name')
	serializer_class = StudentSerializer
	filter_backends = [filters.SearchFilter]
	search_fields = ['full_name', 'roll_number']
