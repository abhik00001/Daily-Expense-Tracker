from django.urls import path
from .views import *
urlpatterns = [
    path("signup",Signup.as_view()),
    path("login",Login.as_view()),
    path("change_password/<int:id>",Login.as_view()),
    path("add_expense",AddExpense.as_view()),
    path("manage_expense/<int:id>",ManageExpense.as_view()),
    path("delete_expense/<int:id>",ManageExpense.as_view()),
    path("update_expense/<int:id>",ManageExpense.as_view()),
]
