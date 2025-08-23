from django.urls import path
from . import views

urlpatterns = [
    path('auth/register/', views.register_user, name='register'),
    path('auth/login/', views.login_user, name='login'),
    path('auth/profile/', views.user_profile, name='profile'),
    
    path('energy/', views.EnergyDataListCreateView.as_view(), name='energy-data'),
    path('waste/', views.WasteDataListCreateView.as_view(), name='waste-data'),
    
    path('courses/', views.TrainingCourseListView.as_view(), name='courses'),
    
    path('blog/', views.BlogPostListView.as_view(), name='blog'),
    path('blog/<int:pk>/', views.BlogPostDetailView.as_view(), name='blog-detail'),
    
    path('contact/', views.contact_message, name='contact'),
    
    path('dashboard/stats/', views.dashboard_stats, name='dashboard-stats'),
]