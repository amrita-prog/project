from django.db import models


class Subject(models.Model):
	name = models.CharField(max_length=100, unique=True)
	code = models.CharField(max_length=50, unique=True)

	def __str__(self) -> str:
		return f"{self.name} ({self.code})"


class ExamTemplate(models.Model):
	subject = models.ForeignKey(Subject, on_delete=models.CASCADE, related_name='templates')
	exam_name = models.CharField(max_length=255)
	file = models.FileField(upload_to='templates/')
	upload_date = models.DateTimeField(auto_now_add=True)
	file_type = models.CharField(max_length=10, blank=True)
	file_size = models.PositiveIntegerField(default=0)
	question_count = models.PositiveIntegerField(default=0)

	def __str__(self) -> str:
		return f"{self.exam_name}"


class Exam(models.Model):
	template = models.ForeignKey(ExamTemplate, on_delete=models.CASCADE, related_name='exams')
	scheduled_at = models.DateTimeField(null=True, blank=True)
	status = models.CharField(max_length=20, default='draft')
	created_at = models.DateTimeField(auto_now_add=True)

	def __str__(self) -> str:
		return f"Exam for {self.template.exam_name}"
