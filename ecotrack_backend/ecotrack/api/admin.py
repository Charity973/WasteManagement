from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from django.contrib.auth.models import User
from .models import UserProfile, EnergyData, WasteData, TrainingCourse, BlogPost

# Define an inline admin descriptor for UserProfile
class UserProfileInline(admin.StackedInline):
    model = UserProfile
    can_delete = False
    verbose_name_plural = 'Profile'

# Define a new User admin
class CustomUserAdmin(UserAdmin):
    inlines = (UserProfileInline,)

# Re-register UserAdmin
admin.site.unregister(User)
admin.site.register(User, CustomUserAdmin)

@admin.register(EnergyData)
class EnergyDataAdmin(admin.ModelAdmin):
    list_display = ('user', 'consumption_kwh', 'cost', 'timestamp')
    list_filter = ('timestamp',)

@admin.register(WasteData)
class WasteDataAdmin(admin.ModelAdmin):
    list_display = ('user', 'waste_type', 'quantity_kg', 'recycled', 'timestamp')
    list_filter = ('waste_type', 'recycled', 'timestamp')

@admin.register(TrainingCourse)
class TrainingCourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'level', 'duration_weeks', 'is_active')
    list_filter = ('level', 'is_active')

@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'category', 'created_at', 'is_published')
    list_filter = ('category', 'is_published', 'created_at')