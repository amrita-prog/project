from django.shortcuts import render
from rest_framework import viewsets, permissions, mixins
from rest_framework.parsers import MultiPartParser, FormParser
from rest_framework.response import Response
from rest_framework import status
from .models import Scan, GradedResult
from .serializers import ScanSerializer, GradedResultSerializer
from .tasks import process_scan


# Create your views here.


class ScanViewSet(mixins.CreateModelMixin, mixins.RetrieveModelMixin, mixins.ListModelMixin, viewsets.GenericViewSet):
	permission_classes = [permissions.IsAuthenticated]
	queryset = Scan.objects.all().select_related('student', 'exam')
	serializer_class = ScanSerializer
	parser_classes = [MultiPartParser, FormParser]

	def create(self, request, *args, **kwargs):
		serializer = self.get_serializer(data=request.data)
		serializer.is_valid(raise_exception=True)
		scan = serializer.save()
		process_scan.delay(scan.id)
		headers = self.get_success_headers(serializer.data)
		return Response({'scan_id': scan.id, 'status': scan.status, 'message': 'Processing started'}, status=status.HTTP_201_CREATED, headers=headers)


class ResultViewSet(mixins.RetrieveModelMixin, mixins.ListModelMixin, viewsets.GenericViewSet):
	permission_classes = [permissions.IsAuthenticated]
	queryset = GradedResult.objects.all().select_related('student', 'exam', 'exam__template')
	serializer_class = GradedResultSerializer
