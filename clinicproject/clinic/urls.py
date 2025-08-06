from django.urls import path
from .views import *

urlpatterns = [
    path('users/login/', LoginView.as_view()),
    path('users/me/', UserProfileView.as_view()),
    path('doctors/', DoctorListCreateView.as_view()),
    # path('appointments/', AppointmentCreateView.as_view()),  # POST
   path("appointments/", AppointmentListCreateView.as_view()),
]
