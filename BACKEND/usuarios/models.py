from django.db import models

# Create your models here.
class Usuario(models.Model):
    nombre_completo = models.CharField(max_length=100)
    correo_electronico = models.EmailField(unique=True)
    telefono = models.CharField(max_length=15)
    contrasena = models.CharField(max_length=128)

    def __str__(self):
        return self.nombre_completo