from django.urls import path
from . import views

urlpatterns = [
	path('reports/overview', views.overview),
	path('reports/subjects', views.subjects),
	path('reports/recent', views.recent),
]