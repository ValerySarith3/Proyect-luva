from django.contrib import admin
from .models import Carrito, ItemCarrito, Favorito

class ItemCarritoInline(admin.TabularInline):
    model = ItemCarrito
    extra = 0

@admin.register(Carrito)
class CarritoAdmin(admin.ModelAdmin):
    list_display = ('id', 'usuario', 'creado_en', 'total')
    inlines = [ItemCarritoInline]

@admin.register(Favorito)
class FavoritoAdmin(admin.ModelAdmin):
    list_display = ('usuario', 'producto', 'agregado_en')
