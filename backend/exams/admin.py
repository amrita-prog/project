from django.contrib import admin
from .models import Subject, ExamTemplate, Exam


@admin.register(Subject)
class SubjectAdmin(admin.ModelAdmin):
	list_display = ("id", "name", "code")
	search_fields = ("name", "code")


@admin.register(ExamTemplate)
class ExamTemplateAdmin(admin.ModelAdmin):
	list_display = ("id", "exam_name", "subject", "upload_date", "question_count")
	list_filter = ("subject",)
	search_fields = ("exam_name",)


@admin.register(Exam)
class ExamAdmin(admin.ModelAdmin):
	list_display = ("id", "template", "scheduled_at", "status", "created_at")
	list_filter = ("status",)
