from django.urls import path
from .views import showdata, registerdata, login, file, getalldata, deletedata, updatedata

urlpatterns = [
    path('showdata/', showdata),
    path('data/', registerdata),
    path('log/', login),
    path('upload/', file),
    path('get/', getalldata),
    path('del/', deletedata),
    path('upd/', updatedata)
]
