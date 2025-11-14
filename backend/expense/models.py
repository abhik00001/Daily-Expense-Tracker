from django.db import models

# Create your models here.

class UserDetail(models.Model):
    fullName = models.CharField(max_length=100)
    email = models.EmailField(max_length=254,unique=True)
    password = models.CharField(max_length=100)
    registration_date = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f'{self.email}'

class Expense(models.Model):
    user = models.ForeignKey(UserDetail, on_delete=models.CASCADE)
    expenseItem = models.CharField(max_length=250,null=True,blank=True)
    expenseDate = models.DateField(auto_now=False,null=True,blank=True)
    expenseCost = models.CharField(max_length=50)
    entry_date = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f'{self.user.email} ({self.expenseItem})'