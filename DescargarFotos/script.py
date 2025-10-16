import csv
import os
import requests
import urllib3
urllib3.disable_warnings(urllib3.exceptions.InsecureRequestWarning)
PATRONES = {
    'griffo': 'https://www.griffo.com.ar/images/productos/{codigo}.jpg',
    'icsa':'https://autopartesicsa.com.ar/wp-content/uploads/2021/01/Art.-{codigo}-300x300.jpg',
    'millgom':'https://www.millgom.com.ar//wp-content/uploads/2019/09/{codigo}-400x400.jpg',
    'purflux':'https://www.purfluxgroupcatalog.com/catalogues/import/photos/PFX/{codigo}.jpg',
    'pibloflex' : 'https://szk.com.ar/wp-content/uploads/{anio}/11/{codigo}.jpg',
    'metalurgica_leo' : 'https://www.autopartesleo.com.ar/images/productos/{codigo}.jpg'
}

productos_error = []

def listar_archivos_marca(marca, base_folder="imagenes"):
    carpeta = os.path.join(base_folder, marca)
    if not os.path.exists(carpeta):
        print(f"No existe la carpeta {carpeta}")
        return []

    for f in os.listdir(carpeta): 
        if os.path.isfile(os.path.join(carpeta, f)):
            f = f.split('.webp')[0]
            f = f.split('.jpg')[0]
            print(f)

def leer_productos(archivo_csv):
    productos = []
    with open(archivo_csv, newline="", encoding="utf-8") as csvfile:
        reader = csv.DictReader(csvfile)
        for row in reader:
            productos.append({
                "codigo": row["codigo"],
                "marca": row["marca"].lower()
            })
    return productos

def descargar_imagen(url, carpeta, nombre, codigo):
    os.makedirs(carpeta, exist_ok=True)
    ruta = os.path.join(carpeta, nombre)
    try:
        r = requests.get(url, timeout=15, verify=False, headers={
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        })
        print(f"[DEBUG] {url} -> {r.status_code} {r.headers.get('Content-Type')}")
        
        if r.status_code == 200 and "image" in r.headers.get("Content-Type", ""):
            with open(ruta, "wb") as f:
                f.write(r.content)
            return True
        else:
            print(f"[ERROR] No encontrada o no es imagen: {url}")
            productos_error.append(codigo)
            return False
    except Exception as e:
        print(f"[ERROR] {e} - {url}")
        productos_error.append(codigo)
        return False

def proceso_descarga():
    productos = leer_productos("productos_sin_foto.csv")
    for prod in productos:
        marca = prod["marca"]
        if marca == 'griffo':
            codigo = prod["codigo"].replace('/','_')
        else:
            codigo = prod["codigo"].replace('_','-')

        if marca != 'pibloflex':
            anio = 2019
        anio = 0

        # print(PATRONES)
        # print(marca)
        if marca in PATRONES:
            # print(marca)

            url = PATRONES[marca.lower()].format(codigo=codigo, anio=anio)
            carpeta = os.path.join("imagenes", marca)
            extension = url.split(".")[-1].split("?")[0]
            nombre_archivo = f"{codigo}.{extension}"
            res = descargar_imagen(url, carpeta, nombre_archivo, codigo)
            if marca == 'pibloflex' and res == False:
                while res == False and anio <= 2025:
                    anio+=1
                    url = PATRONES[marca.lower()].format(codigo=codigo, anio=anio)
                    res = descargar_imagen(url, carpeta, nombre_archivo, codigo)

        else:
            print(f"[SKIP] No hay patrón para la marca: {marca}")
    
    print(productos_error)


def main():
    print('==============================\n' \
    '1- Descargar imagenes\n' \
    '2- Obener nombre de fotos')
    res = input('Opcion: ')

    match res:
        case '1':
            print("=== DESCARGANDO ===")
            proceso_descarga()
        case '2':
            res2 = input('Carpeta: ')
            print(f"=== IMPRIMIENDO NOMBRES DE {res2.capitalize()} ===")
            print(listar_archivos_marca(res2.lower()))

if __name__ == "__main__":
    main()
