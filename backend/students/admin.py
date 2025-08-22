from django.contrib import admin
from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
	list_display = ("id", "full_name", "roll_number", "created_at")
	search_fields = ("full_name", "roll_number")
