from django.urls import path
from .views import listar_productos, CategoriaListCreateView, ProductoDetailView


urlpatterns = [
    path('listar/', listar_productos, name='listar_productos'),
     path('listar/<int:pk>/', ProductoDetailView.as_view(), name='producto_detalle'),
    path('categorias/', CategoriaListCreateView.as_view(), name='categorias'),
]
