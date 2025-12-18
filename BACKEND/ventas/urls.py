from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CarritoViewSet, FavoritoViewSet

router = DefaultRouter()
router.register(r'favoritos', FavoritoViewSet, basename='favorito')
# Carrito es un ViewSet custom, lo ruteamos manual o como singleton si quisiéramos, 
# pero 'list' funciona con router si usamos basename.
# Para acciones custom como 'agregar', el router las soporta con @action.
router.register(r'carrito', CarritoViewSet, basename='carrito')

urlpatterns = [
    path('', include(router.urls)),
]
