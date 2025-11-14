from .models import *
from .serializers import *
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status

#  Create your views here.

class Signup(APIView):
    def post(self,request):
        data = request.data
        serializer = SignupSerializer(data = data)
        if serializer.is_valid():
            serializer.save()
            return Response({"data":serializer.data},status=status.HTTP_201_CREATED)
        return Response({'message':'Email already exist'},status=status.HTTP_406_NOT_ACCEPTABLE)
    
class Login(APIView):
    def post(self,request):
        data = request.data
        email = data.get('email')
        password = data.get('password')
        try:
            user = UserDetail.objects.get(email = email,password = password)
            if user:
                serializer = UserSerializer(user)                
                return Response({"message":"Login Successfull.","userData":serializer.data},status = status.HTTP_200_OK)  
        except:
            return Response({"message":f"Invalid Credentials! Check Data and try again."},status = status.HTTP_404_NOT_FOUND)
        
    def patch(self,request,id):
        try:
            user = UserDetail.objects.get(id=id)
        except UserDetail.DoesNotExist:
            return Response({'message':'User not found'},status=status.HTTP_404_NOT_FOUND)
        
        data = request.data 
        oldPassword= data.get('old_password')
        newPassword= data.get('new_password')
        # print(user.password , oldPassword)
        # print(user.password != oldPassword)
        if user.password != oldPassword:
            return Response({'message':'Current password not match.'},status=status.HTTP_401_UNAUTHORIZED)
        else:
            user.password = newPassword
            user.save()
            return Response({'message':'Password changed successfully'},status=status.HTTP_200_OK)
                
            # serializer = UserSerializer
        
class AddExpense(APIView):
    def post(self,request):
        data = request.data
        # print(data)
        user = UserDetail.objects.get(id = data["user"])
        # data['user'] = user.id
        serializer = ExpenseSerializer(data = data)
        if serializer.is_valid():
            serializer.save()
            return Response({"message":"Data Saved."},status=status.HTTP_200_OK)
        else:
            return Response({"message":"No content."},status=status.HTTP_204_NO_CONTENT)
        
class ManageExpense(APIView):
    def get(self,request,id):
        # user = UserDetail.objects.get(email=email)
        # print(user)
        all_data = Expense.objects.filter(user = id)
        serializer = ExpenseSerializer(all_data,many=True)
        return Response({"data":serializer.data})
    
    def delete(self,request,id):
        try:
            data = Expense.objects.get(id= id)
            data.delete()
            return Response({'message' : "Deleted Successfully."},status=status.HTTP_200_OK)
        except Expense.DoesNotExist:
            return Response({'message':'Expense not found.'},status= status.HTTP_404_NOT_FOUND)
        
    def put(self,request,id):
        try:
            data = Expense.objects.get(id = id)
            update_data = request.data
            serializer = ExpenseSerializer(data ,data = update_data)
            if serializer.is_valid():
                serializer.save()
                return Response({'message':'Data Updated!'},status= status.HTTP_200_OK)
        except Expense.DoesNotExist :
            return Response({'message':'Expense Not Found'},status=status.HTTP_404_NOT_FOUND)
        
