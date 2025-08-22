from django.contrib import admin
from .models import Scan, GradedResult


@admin.register(Scan)
class ScanAdmin(admin.ModelAdmin):
	list_display = ("id", "student", "exam", "status", "created_at")
	list_filter = ("status",)
	search_fields = ("student__full_name", "student__roll_number")


@admin.register(GradedResult)
class GradedResultAdmin(admin.ModelAdmin):
	list_display = ("id", "student", "exam", "total_marks", "processed_at")
	search_fields = ("student__full_name", "student__roll_number")
