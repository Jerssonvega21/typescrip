from docx import Document
import os

os.chdir('/home/vega/Logica2026-1/typescrip')

# Leer el archivo Word
doc = Document('Exposicion_TypeScript.txt')

# Extraer todo el contenido
lineas = []

# Párrafos
for para in doc.paragraphs:
    text = para.text.strip()
    if text:
        lineas.append(text)

# Tablas
for table_idx, table in enumerate(doc.tables):
    if lineas:  # agregar separador si hay contenido previo
        lineas.append("\n" + "="*80)
    
    for row_idx, row in enumerate(table.rows):
        row_content = [cell.text.strip() for cell in row.cells]
        lineas.append(" | ".join(row_content))
    
    lineas.append("="*80)

# Crear el archivo txt
with open('Exposicion_TypeScript_legible.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(lineas))

print("✓ Archivo creado exitosamente: Exposicion_TypeScript_legible.txt")
print(f"✓ Total de líneas: {len(lineas)}")
