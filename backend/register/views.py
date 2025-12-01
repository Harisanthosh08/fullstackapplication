from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
import json
from django.views.decorators.csrf import csrf_exempt
from .models import registerform, fileuploads


def showdata(request):
    return HttpResponse("Hello, this is the register app view.")


@csrf_exempt
def registerdata(request):
    if request.method == 'POST':
        data = json.loads(request.body.decode("utf-8"))

        registerform.objects.create(
            name=data.get("name"),
            rollno=data.get("rollno"),
            email=data.get("email"),
            phone_no=data.get("phone_no"),
            address=data.get("address"),
            department=data.get("department"),
            password=data.get("password")
        )

        return JsonResponse({"message": "Vazthukal Vazthukal"})

    return JsonResponse({"message": "failed"})


@csrf_exempt
def login(request):
    if request.method == "POST":
        data = json.loads(request.body.decode("utf-8"))

        email = data.get("email")
        password = data.get("password")

        user = registerform.objects.filter(email=email, password=password).first()

        if user:
            return JsonResponse({"message": "Login Success"})
        else:
            return JsonResponse({"message": "Invalid email/password"})

    return JsonResponse({"message": "Invalid request"})


@csrf_exempt
def file(request):
    if request.method == "POST":

        email = request.POST.get("email")
        queries = request.POST.get("queries")
        documentation = request.FILES.get("documentation")
        image = request.FILES.get("image")
        medialink = request.FILES.get("medialink")

        fileuploads.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            image=image,
            medialink=medialink
        )

        return JsonResponse({"Message": "Registered"})

    return JsonResponse({"Message": "Invalid request"})


def getalldata(request):
    if request.method == "GET":
        users = registerform.objects.all()
        data = []
        for user in users:
            data.append({
                "name": user.name,
                "rollno": user.rollno,
                "email": user.email,
                "phone_no": user.phone_no,
                "address": user.address,
                "department": user.department,
                "password": user.password
            })
       
        return JsonResponse({"data": data})

    return JsonResponse({"error": "Invalid request"})


@csrf_exempt
def deletedata(request):
    if request.method == "DELETE":
        data = json.loads(request.body.decode("utf-8"))
        email = data.get("email")

        users = registerform.objects.filter(email=email)

        # FIXED ERROR: you wrote 'user.exists()' instead of 'users.exists()'
        if users.exists():
            users.delete()
            return JsonResponse({"MESSAGE": "DELETED"})
        else:
            return JsonResponse({"MESSAGE": "not found"})

    return JsonResponse({"MESSAGE": "Invalid request"})



@csrf_exempt

def updatedata(request) :
    
    if request.method=="PUT":
        data = json.loads(request.body.decode("utf-8"))
        email =data.get("email")
        registerform.objects.filter(email=email).update(
        name=data.get("name"),
        rollno=data.get("rollno"),
        
        phone_no=data.get("phone_no"),
        address=data.get("address"),
        department=data.get("department"),
        password=data.get("password")
        )   
       
        return JsonResponse({"Message":"idk"})

    return JsonResponse({"Message":"updated"})

        
        