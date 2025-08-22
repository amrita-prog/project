from rest_framework.routers import DefaultRouter
from .views import SubjectViewSet, ExamTemplateViewSet, ExamViewSet

router = DefaultRouter()
router.register(r'subjects', SubjectViewSet, basename='subject')
router.register(r'templates', ExamTemplateViewSet, basename='template')
router.register(r'exams', ExamViewSet, basename='exam')

urlpatterns = router.urls