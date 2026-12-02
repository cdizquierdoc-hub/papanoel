# 🎅 Papá Noel es Delivery · Tracker Tundra × Motozone

Tracker de Papá Noel estilo NORAD/Google, pero con look de app de delivery. Papá Noel va en la **Tundra KOMBAT 150S**:
- **Antes del 24:** está en el Polo Norte preparando la moto. Hay cuenta regresiva y la dinámica **Entregas Express**.
- **24 dic, 4:30 a.m. (hora Ecuador):** despega y da la vuelta al globo siguiendo la medianoche: Kiribati, Oceanía, Asia, Europa y Sudamérica.
- **24 dic, 12:00 a.m.:** llega a Ecuador y recorre todas las Motozone hasta la 1:00 a.m. Si la persona comparte su ubicación, Papá Noel también pasa por ahí, justo después de la Motozone más cercana.
- **Entregas Express (1–21 dic):** cada semana hay 3 regalos escondidos en el mapa de Ecuador. Quien los encuentra deja nombre y celular, y cada regalo encontrado es una participación.

## Publicar en GitHub Pages
1. Crea un repo (ej. `papanoel`) en tu cuenta y sube **todo el contenido** de esta carpeta, incluida `img/`.
2. Settings → Pages → *Deploy from a branch* → `main` / `root`.
3. Link: `https://<tu-usuario>.github.io/papanoel/`

## Qué editar (bloque `CONFIG` al inicio del `<script>` en index.html)
- `tiendas`: links de "Compra tu trineo" (Crecos, Orve Hogar, Almacenes Japón). Lo ideal es poner el link directo a la categoría de motos Tundra de cada tienda.
- `motozones`: **todas** las agencias reales en el orden del recorrido, con sus coordenadas exactas (en Google Maps: clic derecho → copiar coordenadas). Las actuales son de ejemplo.
- `semanas`: la agencia cerca de la que aparece cada regalo (`en`) y el `ganador` después del sorteo. En la app los premios se muestran solo como "regalo sorpresa". Al llenarlo, el regalo aparece como "Entregado" con el nombre del ganador.
- `despegue`, `llegadaEcuador`, `finRecorrido`: horarios del 24.

## Probar
- `?demo`: todo el viaje del 24 en 90 segundos (sirve para presentarlo).
- `?t=2026-12-03T12:00`: ver la app en una fecha y hora específicas (por ejemplo, para probar Entregas Express).
- `?src=tiktok`, `?src=qr-babahoyo`, etc.: el canal queda guardado en cada participante.

## Guardar participantes en Google Sheets
Abre una hoja → Extensiones → Apps Script → pega este código → Implementar → Aplicación web (acceso: cualquier usuario) → copia la URL en `appsScriptUrl`.
```js
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([new Date(), d.semana, d.regalo, d.nombre, d.celular, d.ciudad, d.agencia, d.origen]);
  return ContentService.createTextOutput("ok");
}
```
Cada fila es una participación. Para sortear, filtra por semana y regalo y elige una fila al azar.

> Sin `appsScriptUrl` los datos solo quedan en el celular de cada persona. Configúralo **antes** de lanzar.
