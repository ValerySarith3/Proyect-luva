from django.core.management.base import BaseCommand
from productos.models import Categoria, Producto
import random

class Command(BaseCommand):
    help = 'Poblar la base de datos con productos de prueba para LUVA'

    def handle(self, *args, **kwargs):
        self.stdout.write('Limpiando datos antiguos...')
        Producto.objects.all().delete()
        Categoria.objects.all().delete()

        # 1. Crear Estructura de Categorías
        cats_structure = {
            "Maquillaje": ["Labios", "Ojos", "Rostro"],
            "Skincare": ["Serums", "Cremas", "Mascarillas"],
            "Cabello": ["Shampoo", "Tratamientos"]
        }

        created_cats = {}

        for main_cat, sub_cats in cats_structure.items():
            parent = Categoria.objects.create(nombre=main_cat)
            self.stdout.write(f'Creada categoría padre: {main_cat}')
            for sub in sub_cats:
                c = Categoria.objects.create(nombre=sub, categoria_padre=parent)
                created_cats[sub] = c

        # 2. Datos de Productos (Templates para variar)
        
        # Imagenes Disponibles (Local assets names)
        IMG_LIPSTICK = "product_lipstick.png"
        IMG_BLUSH = "product_blush.png"
        IMG_PALETTE = "product_palette.png"
        IMG_SKIN = "banner2.png" # Usaremos el banner de skincare como producto por ahora si falta
        IMG_GENERIC = "logo.png"

        products_data = [
            # MAUILLAJE - LABIOS
            {"cat": "Labios", "base_name": "Labial Matte Rose", "price_min": 45000, "img": IMG_LIPSTICK, "desc": "Color intenso y duración extrema."},
            {"cat": "Labios", "base_name": "Gloss Brillo de Cristal", "price_min": 35000, "img": IMG_LIPSTICK, "desc": "Brillo hidratante no pegajoso."},
            {"cat": "Labios", "base_name": "Tinta Velvet", "price_min": 42000, "img": IMG_LIPSTICK, "desc": "Acabado aterciopelado para tus labios."},
            
            # MAQUILLAJE - ROSTRO
            {"cat": "Rostro", "base_name": "Rubor Compacto", "price_min": 55000, "img": IMG_BLUSH, "desc": "Sonrojo natural con pigmentos minerales."},
            {"cat": "Rostro", "base_name": "Iluminador Glow", "price_min": 62000, "img": IMG_BLUSH, "desc": "Brillo radiante para resaltar tus facciones."},
            
            # MAQUILLAJE - OJOS
            {"cat": "Ojos", "base_name": "Paleta Seducción", "price_min": 120000, "img": IMG_PALETTE, "desc": "12 tonos rosados y dorados de alta pigmentación."},
            {"cat": "Ojos", "base_name": "Sombra Líquida Glitter", "price_min": 38000, "img": IMG_PALETTE, "desc": "Destello instantáneo para tu mirada."},

            # SKINCARE
            {"cat": "Serums", "base_name": "Serum Hialurónico", "price_min": 85000, "img": IMG_SKIN, "desc": "Hidratación profunda y efecto relleno."},
            {"cat": "Cremas", "base_name": "Crema de Noche Reparadora", "price_min": 110000, "img": IMG_SKIN, "desc": "Despierta con una piel renovada."},
            {"cat": "Mascarillas", "base_name": "Mascarilla Arcilla Rosa", "price_min": 45000, "img": IMG_SKIN, "desc": "Detox suave para poros limpios."},

            # CABELLO
            {"cat": "Shampoo", "base_name": "Shampoo Reparación Total", "price_min": 52000, "img": IMG_GENERIC, "desc": "Sin sal ni parabenos."},
            {"cat": "Tratamientos", "base_name": "Oleo Capilar de Argán", "price_min": 75000, "img": IMG_GENERIC, "desc": "Brillo y suavidad sin frizz."},
        ]

        self.stdout.write('Creando productos masivos...')
        
        count = 0
        for p_template in products_data:
            # Crear 3 variaciones de cada prodyucto para hacer volumen
            for i in range(1, 4): 
                cat_obj = created_cats.get(p_template["cat"])
                if not cat_obj: continue

                name = f"{p_template['base_name']} {['Soft', 'Intense', 'Nude', 'Gold', 'Pink'][random.randint(0,4)]}"
                price = p_template["price_min"] + (random.randint(0, 5) * 1000)
                
                Producto.objects.create(
                    nombre=name,
                    descripcion=p_template["desc"],
                    precio=price,
                    cantidad=random.randint(10, 100),
                    categoria=cat_obj,
                    imagen=p_template["img"]
                )
                count += 1
        
        self.stdout.write(self.style.SUCCESS(f'¡Éxito! Se crearon {count} productos en la base de datos.'))
