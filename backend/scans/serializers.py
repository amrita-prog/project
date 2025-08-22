from rest_framework import serializers
from .models import Scan, GradedResult


class ScanSerializer(serializers.ModelSerializer):
	class Meta:
		model = Scan
		fields = ['id', 'student', 'exam', 'image_file', 'status', 'created_at']


class GradedResultSerializer(serializers.ModelSerializer):
	class Meta:
		model = GradedResult
		fields = ['id', 'student', 'exam', 'total_marks', 'per_question', 'processed_at']