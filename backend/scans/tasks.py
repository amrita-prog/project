from celery import shared_task
from django.utils import timezone
from .models import Scan, GradedResult


@shared_task
def process_scan(scan_id: int):
	try:
		scan = Scan.objects.select_related('student', 'exam').get(id=scan_id)
		# Placeholder grading logic
		total_marks = 80
		per_question = {"Q1": 4, "Q2": 3, "Q3": 5}
		GradedResult.objects.create(
			student=scan.student,
			exam=scan.exam,
			total_marks=total_marks,
			per_question=per_question,
			processed_at=timezone.now(),
		)
		scan.status = 'processed'
		scan.save(update_fields=['status'])
	except Scan.DoesNotExist:
		return False
	return True