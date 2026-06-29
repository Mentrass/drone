# BRIEF PARA CLAUDE COWORK — SkyRush Drone Studios
## Sitio web de agencia de video aéreo y servicios drone · Vancouver Island, BC

---

## CÓMO USAR ESTE PAQUETE

Recibes **dos archivos**:

1. **`skyrush-drone-studios.html`** — un sitio web COMPLETO y funcional, ya construido, que sirve como punto de partida y referencia de dirección. Ábrelo en el navegador para ver exactamente la estética, animaciones y estructura buscadas.
2. **Este brief** — el contexto de marca, servicios e instrucciones para que lo lleves al siguiente nivel.

**Tu tarea:** parte del HTML existente y mejóralo / expándelo. No empieces de cero — itera sobre lo que ya funciona. Mantén la dirección estética y la voz; eleva la ejecución, el contenido y los detalles.

---

## LA EMPRESA

- **Nombre:** SkyRush Drone Studios
- **Tagline:** *The sky isn't the limit. It's the canvas.*
- **Ubicación:** Vancouver Island & Gulf Islands, British Columbia, Canadá
- **Operador:** Piloto certificado Transport Canada, equipo boutique
- **Equipo:** DJI Mini 5 Pro (sensor 1", 50MP, 4K/120fps, gimbal 3 ejes, ActiveTrack 360°)
- **Personalidad:** Audaz, técnica, local, profesional con humor seco. Los mejores pilotos de la isla — conocen cada río, acantilado y bosque. Confianza ganada con hechos, no con adjetivos.

---

## LOS 6 SERVICIOS (claros, simples, profesionales)

1. **Eventos & Ocasiones** — Bodas, quinceañeras, aniversarios, cumpleaños. Edición cinematográfica. Entrega 5 días.
2. **Graduaciones** — Ceremonias de colegios/universidades + sesiones de portafolio para graduados.
3. **Deportes Extremos** — Surf, MTB, escalada, kayak, rafting. ActiveTrack 360° a 15 m/s. Atletas y marcas.
4. **Turismo & Destino** — Lodges, campings, ecoturismo, municipios. Panorámicas, amaneceres, contenido social.
5. **Mapeo & Escaneo** — Ortofotos para real estate/loteo/subdivisión, fotogrametría 3D, inspección de techos/estructuras. Entrega GeoTIFF, OBJ, LAZ.
6. **Producción Digital** — Comerciales locales, contenido Instagram/TikTok/YouTube, time-lapses, recorridos virtuales.

---

## TESTIMONIOS DE CLIENTES (ficticios, ya escritos en el HTML — mantenlos o enriquécelos)

1. **Daniela R.** — Boda en Chesterman Beach, Tofino. Cobertura 6h, 47 invitados desde México.
2. **Jake M.** — MTB en Hartland, Victoria. 34K views, 2 sponsors.
3. **Marcus T.** — Coastal Developments, Nanaimo. Terreno 4ha, modelo 3D en 48h, proyecto financiado.
4. **Sandra & Will K.** — Cougar Creek Lodge, Campbell River. Más reservas en 3 semanas que en un año.
5. **Patricia L.** — Graduación UVic, Victoria. Sesión familiar de 23 personas.
6. **CVC Trail Challenge** — Duncan. 250 corredores, 40km, 3 zonas de vuelo.

---

## DIRECCIÓN VISUAL (ya implementada — mantener y refinar)

**Atmósfera:** El cielo justo antes del amanecer sobre el Pacífico — noche que se vuelve alba. No es "web oscura genérica": es específicamente ese momento volando a las 5am sobre el océano.

**Paleta:**
```
--midnight:   #0A0E1A   --deep-sky:  #0D1F3C   --horizon:    #1A3A5C
--rush-amber: #F59E0B   --electric:  #38BDF8   --fog: #94A3B8   --cloud: #E2E8F0
```

**Tipografía:** Space Grotesk (display) · Inter (body) · JetBrains Mono (datos técnicos/specs).

**Librerías 3D y animación (tendencias actuales, ya integradas):**
- **Three.js** — campo de partículas/estrellas animado en el hero que reacciona al mouse + modelo 3D de dron rotando en la sección de equipo.
- **GSAP + ScrollTrigger** — intro del hero por capas, reveals en scroll, contador de stats.
- **IntersectionObserver** para reveals eficientes.

**Elemento firma:** la "línea del horizonte viva" — una línea amber/electric que aparece al hacer scroll, como un dron en ascenso constante.

---

## CÓMO MEJORARLO (oportunidades concretas para Cowork)

1. **Galería de trabajo:** los placeholders son gradientes CSS. Si tienes capacidad de generar/insertar imágenes o video loops, reemplázalos por contenido visual real de paisajes de Vancouver Island (bodas en playa, MTB, lodges, ortofotos).
2. **Lightbox / modal de video:** al clickear un item del portafolio, abrir un modal con el video o galería en grande.
3. **Carousel de testimonios:** añadir auto-play pausable con controles de flecha además del drag actual.
4. **Modelo 3D del dron:** mejorar el modelo Three.js (hélices girando, detalle del gimbal, sombras suaves) o cargar un GLTF real de un quadcopter si está disponible.
5. **Sección de proceso:** opcional — añadir un paso a paso "Cómo trabajamos" (Consulta -> Vuelo -> Edición -> Entrega) con animación de timeline.
6. **Microinteracciones:** cursor custom tipo crosshair sobre las cards, transición de página.
7. **SEO + meta:** Open Graph tags, favicon, meta description para que el link se vea bien al compartir.
8. **Formulario funcional:** conectar a un servicio real (Formspree, Netlify Forms) si se va a desplegar.

---

## VOZ Y TONO

- Confiado sin arrogancia: "mira el trabajo y juzga tú", no "somos los mejores".
- Técnico cuando importa (specs en monospace), humano cuando conecta (testimonios reales).
- Local y orgulloso: nombrar Tofino, Nanaimo, Cowichan, Campbell River, Port Hardy.
- **Evitar:** "soluciones innovadoras", "siguiente nivel", "calidad premium", "sinergias".
- **Usar:** "Volamos donde otros no llegan." / "Cada proyecto es un vuelo único."

---

## REQUISITOS TÉCNICOS

- Mantener todo en **un solo archivo HTML** (CSS + JS embebidos) salvo que decidas separar para producción.
- Librerías vía CDN (Three.js, GSAP). Google Fonts permitido.
- **Totalmente responsive** (móvil, tablet, desktop) — ya lo es, verificar al expandir.
- **Respetar `prefers-reduced-motion`** — ya implementado, mantener al añadir animaciones.
- **Accesibilidad:** contraste AA, focus visible, alt text en imágenes que añadas.
- Sin dependencias de backend obligatorias.

---

## DEFINICIÓN DE ÉXITO

El sitio debe sentirse como si SkyRush llevara años volando sobre Vancouver Island — pulido, vivo, con movimiento que sirve a la marca (no decorativo). Un cliente potencial que llega a la landing debe entender en 5 segundos qué hacen, ver trabajo que lo convenza, y saber cómo cotizar. Servicios claros y simples; ejecución elegante; animaciones fluidas.

**Archivo final:** `skyrush-drone-studios.html`
