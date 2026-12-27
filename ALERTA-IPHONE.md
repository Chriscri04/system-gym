# Registro de cazador y alerta

- `src/features/profile/model.ts` define el perfil y la escala de rango. El total de los tres 1RM estimados se divide por el peso corporal. Los límites de D, C, B, A y S son 2×, 3×, 4×, 5× y 6×. E cubre el resto. Es una escala del juego.
- `src/features/profile/forms.tsx` reúne el formulario de calibración y sus controles.
- `src/data/hunter-store.ts` guarda el perfil, los dos puntos de referencia y el estado de alerta. El contrato asincrónico admite otro proveedor de almacenamiento.
- `src/features/mission/geo.ts` contiene la distancia Haversine y el filtro. `alert.tsx` administra la escucha GPS, los permisos y la señal sonora. `location-form.tsx` administra los puntos de referencia.
- `src/app/_layout.tsx` exige un perfil y aplica la alerta a todas las pantallas. `settings.tsx` contiene la configuración y el simulador.

## Atajos en iPhone

1. Una vez publicada esta versión, abre SYSTEM GYM en Safari, registra tu perfil y guarda tus coordenadas en Configuración. Usa Safari para la preparación y para el enlace del Atajo, ya que el icono instalado podría tener almacenamiento separado.
2. Crea una alarma de las 6:00 a. m. en **Reloj**.
3. En **Atajos**, abre **Automatización → + → Alarma**. Selecciona la alarma de 6:00 y el evento **Cuando suene**. Si prefieres abrir la misión al cerrar la alarma, selecciona **Cuando se detenga**.
4. Selecciona **Ejecutar inmediatamente** y agrega la acción **Abrir URLs** con `https://chriscri04.github.io/system-gym/?alert=1`. Guarda la automatización.
5. Prueba con una alarma cercana. Desbloquea el teléfono si iOS lo pide. En la página roja, pulsa **Activar GPS y sonido**, concede ubicación precisa y mantén Safari abierto durante la validación.

La alarma nativa de Reloj sigue siendo el despertador. El botón web inicia el sonido con un gesto compatible con Safari. Cada lectura GPS reciente debe cumplir el límite con su margen de precisión. El sistema requiere tres lecturas de la misma condición repartidas en al menos diez segundos. Se descarta la secuencia si la página deja de estar visible o si falla la ubicación. El filtro reduce falsos positivos, pero un navegador no puede autenticar una ubicación manipulada.

## Prueba en Windows

Ejecuta `npm run web`, crea el perfil y abre **Configuración**. En el simulador, pulsa **Simular unos pasos**, **Simular salto GPS impreciso** o emite tres lecturas de salida o llegada. Cada pulsación avanza cinco segundos virtuales. El resultado de la simulación no cambia la alerta real ni usa tus coordenadas guardadas. El simulador solo aparece en desarrollo.
