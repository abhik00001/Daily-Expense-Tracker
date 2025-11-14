from rest_framework import serializers
from .models import *

class SignupSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserDetail
        fields = '__all__'
        
    def validate(self, validated_data):
        email = validated_data.get('email')
        if UserDetail.objects.filter(email = email).exists():
            raise serializers.ValidationError({'message': 'Email already exists.'})

        return validated_data
    
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserDetail
        exclude = ['password']

class ExpenseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Expense
        # exclude = ['user']
        fields = "__all__"
    


