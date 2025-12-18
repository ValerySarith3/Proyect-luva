# productos/serializers.py

from rest_framework import serializers
from .models import Producto, Categoria  # ← Agrega la importación de Categoria

class ProductoSerializer(serializers.ModelSerializer):
    categoria = serializers.StringRelatedField() # Devolverá el nombre de la categoría en lugar del ID
    class Meta:
        model = Producto
        fields = '__all__'

class CategoriaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categoria
        fields = '__all__'
