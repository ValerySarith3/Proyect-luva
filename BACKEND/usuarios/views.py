# usuarios/views.py

from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import JsonResponse
from .models import Usuario

@api_view(['POST'])
def registrar_usuario(request):
    data = request.data
    usuario = Usuario.objects.create(
        nombre_completo=data['nombre_completo'],
        correo_electronico=data['correo_electronico'],
        telefono=data['telefono'],
        contrasena=data['contrasena']  # Idealmente deberías encriptarla
    )
    return Response({"mensaje": "Usuario creado correctamente"}, status=201)


@api_view(['POST'])
def login_usuario(request):
    data = request.data
    correo = data.get('correo_electronico')
    contrasena = data.get('contrasena')

    try:
        usuario = Usuario.objects.get(correo_electronico=correo)

        if usuario.contrasena == contrasena:
            return Response({
                'mensaje': 'Inicio de sesión exitoso',
                'usuario': usuario.nombre_completo
            }, status=200)
        else:
            return Response({'error': 'Contraseña incorrecta'}, status=401)

    except Usuario.DoesNotExist:
        return Response({'error': 'Usuario no encontrado'}, status=404)
