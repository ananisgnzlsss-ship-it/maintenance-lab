# Maintenance Lab

Laboratorio académico interactivo de gestión del mantenimiento, en español. Aplicación estática sin servidor ni claves de API.

## Módulos

- Tres activos ilustrados y flujos funcionales: faja transportadora, bomba centrífuga y línea de envasado.
- MTBF, MTTR, disponibilidad, tasa de fallas y recomendaciones por indicador.
- Confiabilidad y mantenibilidad exponenciales; curva de la bañera conceptual.
- Matriz RCM editable y prioridades por NPR y consecuencias graves.
- OEE, factores de pérdidas y capacidad productiva efectiva.
- CAN y CAE de dos máquinas, tasas de 8 % y 6,75 %, vida inicial de cinco años, incluyendo tasa cero.
- Perfil y datos actuales guardados localmente en el navegador.

## Ejecutar y probar

Requiere Node.js 20 o posterior. No necesita instalar dependencias.

```sh
npm test
npm start
```

Abre http://127.0.0.1:4173. También puede alojarse en cualquier servidor estático.

## GitHub Pages

En Settings → Pages, selecciona **Deploy from a branch**, rama **main**, carpeta **/(root)** y guarda. El archivo `index.html` es la entrada; debe acompañarse de `app.js`, `core.js` y `styles.css`.

## Datos y alcance

Los datos iniciales son ficticios. Los datos actuales y nombres introducidos se guardan en localStorage del navegador, sin enviarse a GitHub ni a un servidor. Las fuentes de Google Fonts son opcionales y tienen tipografías locales de respaldo.

El asistente usa reglas explicables; no incorpora IA generativa ni simula una conexión inexistente. El modelo de confiabilidad supone tasa constante; la curva de la bañera es un esquema conceptual. El análisis RCM es académico y debe validarse con fabricantes y responsables antes de uso industrial. Los límites de los semáforos se describen en la guía de la aplicación.

CAN se define aquí como costo actual neto, con costos positivos y valor residual descontado como reducción del costo. Para elegir inversiones se deben validar los supuestos de servicio, horizonte y tasa común. La aplicación advierte cuando las tasas o vidas difieren.

Referencias: [Vorne · OEE](https://www.oee.com/calculating-oee/), [NIST · curva de la bañera](https://www.itl.nist.gov/div898/handbook/apr/section1/apr124.htm), [NIST · modelo exponencial](https://www.itl.nist.gov/div898/handbook/apr/section1/apr161.htm).

## Descargar resultados

El botón **Descargar resultados en Excel** genera un archivo .xlsx con ocho hojas: Resumen, Indicadores, Confiabilidad, RCM, OEE, Costos, Activos y Curva de bañera. Incluye los datos actuales de las tres máquinas, ilustraciones, flujos, gráficos, recomendaciones y semáforos. Es un informe estático de resultados; vuelve a descargarlo para reflejar cambios. La exportación se realiza en el navegador, sin enviar los datos a un servidor. Se utiliza ExcelJS 4.4.0, distribuido con licencia MIT (EXCELJS-LICENSE.txt).
