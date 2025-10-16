import openpyxl
import json 
import re

wb = openpyxl.Workbook()

hoja = wb.active

hoja.title = "Productos"

try:

    with open('product_index.json', 'r', encoding="utf-8") as archivo_json:
        productos = json.load(archivo_json)

except Exception as e:
    print(e)

def listar(lista):
    texto = ''
    for i in lista:
        texto += f'{i} '

    return texto

def limpiar(item):
    texto_limpio = re.sub(r'<[^>]+>', '', item)
    texto_limpio = ' '.join(texto_limpio.split())
    print(texto_limpio)
    return texto_limpio

hoja.append(('Referencia','Nombre', 'Marca', 'Precio', 'Especificaciones', 'Modelos', 'Modelos Detallados', 'Vehiculos', 'Tipo', 'Url'))

for producto in productos:
    # print(producto)
    carac = producto.get('caracteristicas') or {}

    if not isinstance(carac, dict):
        carac = {}

    tupla = (
        producto.get('reference', ''),
        producto.get('product_name', ''),
        producto.get('brand_name', ''),
        producto.get('price', ''),
        limpiar(producto.get('product_summary', '')),
        listar(carac.get('Modelo', '')),
        listar(producto.get('modelos_detallados', '')),
        listar(carac.get('Vehiculo', '')),
        listar(carac.get('Tipo', '')),
        producto.get('image_url', '')
    )

    print(tupla)
    hoja.append(tupla)

wb.save('productos.xlsx')
