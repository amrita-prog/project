from django.db import models
from students.models import Student
from exams.models import Exam


class Scan(models.Model):
	STATUS_CHOICES = (
		('queued', 'Queued'),
		('processed', 'Processed'),
		('failed', 'Failed'),
	)
	student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='scans')
	exam = models.ForeignKey(Exam, on_delete=models.CASCADE, related_name='scans')
	image_file = models.ImageField(upload_to='scans/')
	status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='queued')
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"Scan {self.id} - {self.student}"


class GradedResult(models.Model):
	student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='results')
	exam = models.ForeignKey(Exam, on_delete=models.CASCADE, related_name='results')
	total_marks = models.IntegerField(default=0)
	per_question = models.JSONField(default=dict)
	processed_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"Result {self.id} - {self.student} - {self.total_marks}"
