from rest_framework import viewsets, status, permissions
from rest_framework.response import Response
from rest_framework.decorators import action
from .models import Carrito, ItemCarrito, Favorito
from .serializers import CarritoSerializer, ItemCarritoSerializer, FavoritoSerializer
from django.shortcuts import get_object_or_404

class CarritoViewSet(viewsets.ViewSet):
    permission_classes = [permissions.IsAuthenticated]

    def list(self, request):
        carrito, _ = Carrito.objects.get_or_create(usuario=request.user)
        serializer = CarritoSerializer(carrito)
        return Response(serializer.data)

    @action(detail=False, methods=['post'])
    def agregar(self, request):
        carrito, _ = Carrito.objects.get_or_create(usuario=request.user)
        producto_id = request.data.get('producto_id')
        cantidad = int(request.data.get('cantidad', 1))

        item, created = ItemCarrito.objects.get_or_create(
            carrito=carrito, 
            producto_id=producto_id,
            defaults={'cantidad': 0}
        )
        item.cantidad += cantidad
        item.save()

        return Response(CarritoSerializer(carrito).data)

    @action(detail=False, methods=['post'])
    def eliminar(self, request):
        carrito, _ = Carrito.objects.get_or_create(usuario=request.user)
        item_id = request.data.get('item_id')
        item = get_object_or_404(ItemCarrito, id=item_id, carrito=carrito)
        item.delete()
        return Response(CarritoSerializer(carrito).data)
    
    @action(detail=False, methods=['post'])
    def actualizar(self, request):
         carrito, _ = Carrito.objects.get_or_create(usuario=request.user)
         item_id = request.data.get('item_id')
         cantidad = int(request.data.get('cantidad', 1))
         item = get_object_or_404(ItemCarrito, id=item_id, carrito=carrito)
         if cantidad > 0:
             item.cantidad = cantidad
             item.save()
         else:
             item.delete()
         return Response(CarritoSerializer(carrito).data)


class FavoritoViewSet(viewsets.ModelViewSet):
    serializer_class = FavoritoSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Favorito.objects.filter(usuario=self.request.user)

    def perform_create(self, serializer):
        serializer.save(usuario=self.request.user)

    @action(detail=False, methods=['post'])
    def toggle(self, request):
        producto_id = request.data.get('producto_id')
        favorito = Favorito.objects.filter(usuario=request.user, producto_id=producto_id).first()
        if favorito:
            favorito.delete()
            return Response({'status': 'eliminado'})
        else:
            Favorito.objects.create(usuario=request.user, producto_id=producto_id)
            return Response({'status': 'agregado'}, status=status.HTTP_201_CREATED)
