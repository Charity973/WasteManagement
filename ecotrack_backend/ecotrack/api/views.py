from django.shortcuts import render

# Create your views here.
from rest_framework import status, generics, permissions
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.contrib.auth import login
from django.contrib.auth.models import User
from django.utils import timezone
from .models import UserProfile, EnergyData, WasteData, TrainingCourse, BlogPost
from .serializers import (
    UserRegistrationSerializer, UserLoginSerializer, UserSerializer,
    EnergyDataSerializer, WasteDataSerializer, TrainingCourseSerializer,
    BlogPostSerializer
)

@api_view(['POST'])
@permission_classes([AllowAny])
def register_user(request):
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        # Create user profile
        UserProfile.objects.create(
            user=user,
            user_type=request.data.get('user_type', 'household'),
            phone_number=request.data.get('phone_number', ''),
            address=request.data.get('address', '')
        )
        return Response({
            'user': UserSerializer(user).data,
            'message': 'User created successfully'
        }, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
@permission_classes([AllowAny])
def login_user(request):
    serializer = UserLoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data['user']
        login(request, user)
        return Response({
            'user': UserSerializer(user).data,
            'message': 'Login successful'
        })
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_profile(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data)

class EnergyDataListCreateView(generics.ListCreateAPIView):
    serializer_class = EnergyDataSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return EnergyData.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class WasteDataListCreateView(generics.ListCreateAPIView):
    serializer_class = WasteDataSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return WasteData.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class TrainingCourseListView(generics.ListAPIView):
    serializer_class = TrainingCourseSerializer
    permission_classes = [AllowAny]
    queryset = TrainingCourse.objects.filter(is_active=True)

class BlogPostListView(generics.ListAPIView):
    serializer_class = BlogPostSerializer
    permission_classes = [AllowAny]
    
    def get_queryset(self):
        category = self.request.query_params.get('category', None)
        queryset = BlogPost.objects.filter(is_published=True)
        if category:
            queryset = queryset.filter(category=category)
        return queryset

class BlogPostDetailView(generics.RetrieveAPIView):
    serializer_class = BlogPostSerializer
    permission_classes = [AllowAny]
    queryset = BlogPost.objects.filter(is_published=True)

@api_view(['POST'])
@permission_classes([AllowAny])
def contact_message(request):
    from .models import ContactMessage
    from .serializers import ContactMessageSerializer
    
    serializer = ContactMessageSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'message': 'Thank you for your message!'}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def dashboard_stats(request):
    user = request.user
    
    # Energy stats
    energy_data = EnergyData.objects.filter(user=user)
    total_energy = sum([ed.consumption_kwh for ed in energy_data]) if energy_data else 0
    total_energy_cost = sum([ed.cost for ed in energy_data]) if energy_data else 0
    
    # Waste stats
    waste_data = WasteData.objects.filter(user=user)
    total_waste = sum([wd.quantity_kg for wd in waste_data]) if waste_data else 0
    recycled_waste = sum([wd.quantity_kg for wd in waste_data if wd.recycled]) if waste_data else 0
    recycling_rate = (recycled_waste / total_waste * 100) if total_waste > 0 else 0
    total_earnings = sum([wd.earnings for wd in waste_data]) if waste_data else 0
    
    return Response({
        'energy': {
            'total_consumption': float(total_energy),
            'total_cost': float(total_energy_cost),
            'entries_count': energy_data.count()
        },
        'waste': {
            'total_waste': float(total_waste),
            'recycled_waste': float(recycled_waste),
            'recycling_rate': float(recycling_rate),
            'total_earnings': float(total_earnings),
            'entries_count': waste_data.count()
        }
    })