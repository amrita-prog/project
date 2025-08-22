from django.shortcuts import render
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from students.models import Student
from scans.models import GradedResult
from exams.models import Exam, ExamTemplate
from django.utils.timezone import now
from django.db import models


# Create your views here.


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def overview(request):
	total_students = Student.objects.count()
	papers_checked = GradedResult.objects.count()
	pending = max(total_students - papers_checked, 0)
	avg_marks = GradedResult.objects.aggregate(avg=models.Avg('total_marks'))['avg'] or 0
	return Response({
		'total_students': total_students,
		'papers_checked': papers_checked,
		'pending': pending,
		'avg_marks': round(avg_marks),
	})


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def subjects(request):
	# Simple placeholder aggregation; in real app join through Exam -> Template -> Subject
	data = []
	for template in ExamTemplate.objects.select_related('subject')[:10]:
		results = GradedResult.objects.filter(exam__template=template)
		total = results.count()
		avg = results.aggregate(avg=models.Avg('total_marks'))['avg'] or 0
		data.append({
			'subject': template.subject.name,
			'avg_marks': round(avg),
			'total_students': total,
			'checked': total,
		})
	return Response(data)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def recent(request):
	items = GradedResult.objects.select_related('student', 'exam', 'exam__template', 'exam__template__subject').order_by('-processed_at')[:10]
	return Response([
		{
			'student_name': it.student.full_name,
			'subject': it.exam.template.subject.name if it.exam.template.subject_id else None,
			'marks': it.total_marks,
			'time': it.processed_at,
		}
		for it in items
	])
