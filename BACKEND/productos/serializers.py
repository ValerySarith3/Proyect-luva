# productos/serializers.py

from rest_framework import serializers
from .models import Producto, Categoria  # ← Agrega la importación de Categoria

class ProductoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Producto
        fields = '__all__'

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = '__all__'
