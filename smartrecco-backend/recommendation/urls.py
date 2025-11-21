from django.urls import path
from .views import RecommendView
from .auth_views import RegisterView, LoginView, LogoutView


urlpatterns = [
    path('recommend/', RecommendView.as_view(), name='recommend'),
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('logout/', LogoutView.as_view(), name='logout'),
]
