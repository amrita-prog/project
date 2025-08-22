from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework import status


@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
	email = request.data.get('email')
	password = request.data.get('password')
	full_name = request.data.get('full_name') or ''
	
	if not email or not password:
		return Response({'detail': 'email and password required'}, status=status.HTTP_400_BAD_REQUEST)
	
	if User.objects.filter(username=email).exists():
		return Response({'detail': 'user exists'}, status=status.HTTP_400_BAD_REQUEST)
	
	try:
		user = User.objects.create_user(
			username=email,
			email=email,
			first_name=full_name,
			password=password,  # Use create_user instead of create for proper password hashing
		)
		return Response({
			'id': user.id, 
			'email': user.email, 
			'name': user.first_name
		}, status=status.HTTP_201_CREATED)
	except Exception as e:
		return Response({'detail': str(e)}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
	user = request.user
	return Response({
		'id': user.id, 
		'email': user.email, 
		'name': user.first_name
	})
