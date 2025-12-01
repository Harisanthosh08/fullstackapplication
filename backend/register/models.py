from django.db import models

class registerform(models.Model):
    name = models.CharField(max_length=15)
    rollno = models.IntegerField(null=True)
    email = models.EmailField(unique=True)
    phone_no = models.CharField(max_length=10)
    address = models.TextField()
    department = models.CharField(max_length=15)
    password = models.CharField(max_length=128, null=True, blank=True)


class studentdetails(models.Model) :
    fullname =models.CharField(max_length=20)  
    email=models.EmailField(unique=True)
    password=models.CharField(max_length=15)
    roll_no=models.IntegerField()
    Department=models.CharField(max_length=50)
    Year_of_Study=models.IntegerField()
    Mobileno=models.CharField(max_length=10)
    Address=models.TextField()

class fileuploads(models.Model) :

    email=models.EmailField(unique=True)
    queries=models.TextField()
    documentation=models.FileField(upload_to="doc/",blank=True,null=True)
    image=models.ImageField(upload_to="img/",blank=True,null=True)
    medialink=models.URLField(max_length=300,blank=True,null=True)
    
   