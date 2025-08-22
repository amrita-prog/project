from rest_framework import serializers
from .models import Subject, ExamTemplate, Exam


class SubjectSerializer(serializers.ModelSerializer):
	class Meta:
		model = Subject
		fields = ['id', 'name', 'code']


class ExamTemplateSerializer(serializers.ModelSerializer):
	subject = SubjectSerializer(read_only=True)
	subject_id = serializers.PrimaryKeyRelatedField(queryset=Subject.objects.all(), source='subject', write_only=True)

	class Meta:
		model = ExamTemplate
		fields = ['id', 'subject', 'subject_id', 'exam_name', 'file', 'upload_date', 'file_type', 'file_size', 'question_count']


class ExamSerializer(serializers.ModelSerializer):
	template = ExamTemplateSerializer(read_only=True)
	template_id = serializers.PrimaryKeyRelatedField(queryset=ExamTemplate.objects.all(), source='template', write_only=True)

	class Meta:
		model = Exam
		fields = ['id', 'template', 'template_id', 'scheduled_at', 'status', 'created_at']