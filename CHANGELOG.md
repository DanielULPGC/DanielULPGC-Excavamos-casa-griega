# Cambios

## 6.1.1 · coherencia y legibilidad (03-12-2026)
- Ocho textos que contradecían las correcciones de la 6.1 se ajustan: nota de la moneda, misiones de comida y de fechar, «cómo lo sabemos» de la época actual, correlación griega del reto, cerámica arcaica, «Lo que vemos» del nivel griego de B y del hogar.
- La explicación de la correlación griega se separa por parejas de catas (`grCA`, `grAB`): la frase sobre la cata C ya no aparece al pulsar A–B.
- Carbono 14: vuelve a explicar a qué restos se aplica y que da un intervalo; se añade el ejemplo de la madera vieja.
- Legibilidad: 15 textos ES/EN reescritos con frases más cortas y léxico de Primaria, sin cambiar su contenido.
- Cuaderno: la migración de «Para poner fecha» se aplica a todos los hallazgos (antes solo al carbón); devoluciones con «Uso:» en ES y EN.
- Validador: comprueba que cada correlación tiene su explicación en cada idioma y que los usos y `openUse` del cuaderno existen.
- Pruebas: `pruebas/ciencia.cjs` (contenido, coherencia y cuaderno) se añade a la integración continua.
- Integración continua: acciones de GitHub actualizadas a versiones que se ejecutan con Node.js 24 (checkout v5, setup-python v6, setup-node v5, upload-artifact v6).

## 6.1 · primer bloque de correcciones científicas (candidata, sin publicar)
- Fechas marcadas como «Escenario»; separación entre orden relativo y fecha.
- Corte y relleno en hoyos y zanjas; término *post quem* con depósito no alterado; circulación prolongada de monedas.
- El radiocarbono fecha la muestra, no el suceso; «Para poner fecha» deja de ofrecerse como uso antiguo del carbón.
- La función del hogar, del carbón y de la cerámica a mano queda abierta en el cuaderno.
- Corrección: en la cata C el nivel griego apoya sobre el arcaico, no sobre el terreno natural.

## 6.0 · repositorio (26-10-2026)
- Paquete autónomo: Three.js r128 y tipografías autoalojadas; la versión web no hace ninguna petición externa.
- Separación en `fuente/plantilla.html` (motor) y `datos/yacimiento.json` (contenido), con `herramientas/construir.py`. La versión CDN reconstruida es idéntica byte a byte a la publicada como v6.
- Fichero único sin conexión en `descargas/`.
- Pruebas automáticas en navegador con resultados PASS/FAIL/BLOCKED/NOT_RUN, integración continua y manifiesto SHA-256.

## 6.0 · motor separado del contenido
- Bloque de datos JSON, catálogo de 24 modelos paramétricos y validador de datos. Verificación: 15 estados idénticos píxel a píxel con 5.1.

## 5.x
- Excavación en tres niveles verticales y línea de tiempo continua que reproduce la simulación (ocho momentos).
- Vista «Plano»: las tres catas sobre el mismo terreno cuadriculado, con plano y escala.

## 4.x
- Auditoría didáctica y de código: zonas que saltaban de cata, objetos ocultos seleccionables, nombre accesible del botón de ideas, contraste de etiquetas de época, «nivel» → «tanda».
- Estratigrafía de conjunto con correlaciones (alta, media, hipótesis) y reto de correlación.

## 3.x y anteriores
- Ampliación a tres catas y varias épocas; auditoría de la base científica; cuaderno de campo, retos, bilingüismo ES/EN.
