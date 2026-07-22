# Brief de Proyecto — Sitio Web Asesoría & Servicio (AYSC)

## Rol y objetivo de este documento

Este documento es el informe de proyecto para el desarrollador web. Contiene la información del negocio, el branding y los requisitos visuales que debe seguir el sitio. El desarrollador trabajará sobre una **plantilla base de HTML ya existente** y cuenta con un **prompt inicial** entregado por separado para adaptar dicha plantilla al negocio. Este README complementa ese prompt: aporta el contenido, la identidad de marca y los estándares visuales que el resultado final debe cumplir.

> **Nota:** este README no define ni sugiere la estructura de secciones de la página. El desarrollador debe respetar la estructura de la plantilla base.

## Tipo de proyecto

**Landing page** de conversión — el negocio busca que los visitantes agenden una cita/consulta. Se infiere de los materiales disponibles (todos los flyers cierran con un llamado a la acción tipo "Agenda tu cita").

---

## 1. Información del negocio

Información extraída de los flyers y fotografías provistas en la carpeta `imagenes/`.

- **Nombre de marca:** Asesoría & Servicio — Consultoría Integral (logotipo abreviado como **AYSC**, visible también en la fachada física del despacho).
  - ⚠️ **A confirmar con el cliente:** uno de los flyers ("Declaraciones Anuales 2025") incluye al pie el texto "MIRA Asesoría Contable y Fiscal". Este texto no aparece en ningún otro material (ni en el logo, ni en la fachada del edificio), por lo que probablemente es texto de plantilla (Canva) sin editar y no el nombre real del negocio. Se recomienda validar con el cliente antes de fijar el nombre definitivo en el sitio.
- **Teléfono:** 449 660 2994
- **Facebook:** [facebook.com/tuasesorcontableyfisca](https://www.facebook.com/tuasesorcontableyfisca)
- **Ubicación:** Aguascalientes, México (mencionado explícitamente en el flyer de Declaraciones Anuales). No se encontró una dirección exacta (calle/número) en el material; solo existe una fotografía de la fachada del edificio. Se recomienda solicitar la dirección completa al cliente.
- **Horario de atención:** no se encontró esta información en el material disponible. Solicitar al cliente.

### Servicios / productos identificados

- Consultoría Financiera
- Consultoría Fiscal
- Consultoría Integral
- Impulso para negocios / Estrategias Empresariales
- Estrategias fiscales para PYMES (flujo de ingresos y cumplimiento de obligaciones fiscales)
- Contabilidad para negocios
- Declaraciones Anuales para Personas Físicas (incluye: revisión de ingresos y deducciones, presentación sin errores, asesoría profesional personalizada)

### Precios y promociones detectados

- Servicios integrales para pequeñas y medianas empresas **desde $1,200 MXN**.
- Promoción: **1ª sesión de asesoría gratis**.
- Llamado a la acción recurrente en todo el material: **"Agenda tu cita"**.

---

## 2. Branding

### Paleta de colores

Colores aproximados, extraídos visualmente del logotipo y los flyers (no provienen de un manual de marca, por lo que deben tratarse como referencia y ajustarse con el cliente si es necesario):

| Uso | Color | HEX |
|---|---|---|
| Primario (azul marino corporativo) | Azul marino | `#0B2545` |
| Secundario (azul medio, presente en el ícono del logo) | Azul corporativo | `#1B3B6F` |
| Acento premium (dorado, usado en CTAs y textos destacados) | Dorado | `#D9A84E` |
| Acento secundario (naranja, presente en el ícono del logo) | Naranja | `#E8823A` |
| Fondo / espacios en blanco | Blanco | `#FFFFFF` |
| Texto principal | Carbón | `#1B1F27` |

Uso sugerido: azul marino y azul corporativo como base (fondos, encabezados, elementos estructurales), dorado como acento principal para CTAs y detalles premium, naranja como acento secundario puntual (asociado al ícono del logo), blanco para respirar el layout y carbón para texto de lectura.

### Tipografía sugerida

- **Encabezados / hero:** una tipografía serif elegante (por ejemplo, *Playfair Display*) — inspirada en el tratamiento editorial observado en uno de los materiales del negocio, que ya transmite un carácter premium y corporativo.
- **Cuerpo de texto / UI:** una sans-serif limpia y moderna (por ejemplo, *Inter*, *Montserrat* o *Poppins*), coherente con el estilo bold/geométrico usado en los flyers de servicios.

### Identidad visual

- Fotografía corporativa: oficinas, equipos de trabajo, documentos, gráficas financieras y calculadoras — mantener esa estética profesional/financiera si se usan imágenes de stock adicionales.
- Iconografía asociada a checklists, cumplimiento y orden (checkmarks, calendarios, reportes).
- Tono de marca: confiable, profesional, orientado a resultados para pequeñas y medianas empresas.

---

## 3. Estilo visual obligatorio

El sitio debe transmitir:

- Estilo **premium, enterprise y corporativo de marca**.
- Nivel **big tech**: elegante y a la vez minimalista.

---

## 4. Efectos y animaciones requeridos

El sitio debe incluir:

- Efectos visuales y **animaciones activadas por scroll**.
- **Pantalla de carga (preloader)** con spinner + logo del negocio.
- **Animación en el título del hero**: efecto máquina de escribir (typewriter), cambio de color en las letras u otro efecto tipográfico equivalente.

---

## 5. Instrucciones sobre assets

- El logo está disponible en la carpeta `imagenes/`, pero **viene con fondo**: el desarrollador debe removerle el fondo antes de usarlo en el sitio (exportar como PNG/SVG con fondo transparente).
- Se encontraron **dos variantes del logo** (una sobre fondo blanco con ícono naranja, otra sobre fondo azul con ícono geométrico azul/blanco). Elegir la de mayor resolución/nitidez para el sitio y, de ser posible, confirmar con el cliente cuál es la versión oficial vigente.
- Las imágenes tipo flyer (`declaraciones anuales 2025...png`, `estrategia fiscal para pyme.png`, y las imágenes "WhatsApp Image...") son **piezas publicitarias con texto ya incrustado**, no assets listos para el sitio. Úsalas solo como referencia de contenido/tono/branding, no las subas tal cual como imágenes finales de la página.
- La carpeta `imagenes/` también incluye **dos videos** ("WhatsApp Video..."). No se especificó su uso; quedan disponibles como recurso opcional (por ejemplo, video de fondo en el hero) a criterio del desarrollador y del cliente.
- La fotografía de la fachada del despacho puede usarse como referencia de ubicación/presencia física, pero no contiene texto de dirección legible.

---

## 6. Nota para el desarrollador

Puedes **iterar sobre el proyecto usando Claude Code**, dándole instrucciones las veces que sea necesario, hasta lograr el resultado deseado. No es necesario acertar todo desde el primer intento: ajusta, corrige y refina con Claude en el camino.

---

## Checklist de trabajo

- [ ] Remover el fondo del logo y exportarlo en formato transparente (PNG/SVG).
- [ ] Elegir/confirmar la variante oficial del logo (fondo blanco vs. fondo azul).
- [ ] Confirmar con el cliente el nombre oficial de marca (aclarar inconsistencia "MIRA Asesoría Contable y Fiscal").
- [ ] Solicitar al cliente la dirección física exacta y el horario de atención (no disponibles en el material).
- [ ] Aplicar la paleta de colores definida (azul marino, azul corporativo, dorado, naranja, blanco, carbón).
- [ ] Aplicar la tipografía sugerida (serif premium para encabezados + sans-serif para cuerpo).
- [ ] Cargar en el sitio la información del negocio: nombre, teléfono, Facebook, servicios y precios.
- [ ] Implementar el preloader (spinner + logo) al cargar el sitio.
- [ ] Implementar animaciones activadas por scroll.
- [ ] Implementar la animación del título del hero (typewriter / cambio de color en letras).
- [ ] Validar que el resultado final se vea premium, corporativo y minimalista (nivel big tech).
- [ ] Decidir si se usan los videos de `imagenes/` como recurso adicional.
- [ ] Iterar con Claude Code sobre la plantilla base hasta cerrar el resultado final.
