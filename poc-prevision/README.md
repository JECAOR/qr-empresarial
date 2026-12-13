# Prueba de concepto · previsión de actividad semanal

Componente **independiente** de QR Empresarial. No forma parte de la aplicación
y no la modifica: vive aquí, se ejecuta aparte y solo **lee** la base de datos
del proyecto.

Evidencia `GA8_220501096_AA2_EV04_ITC`, a partir del taller de tecnologías
emergentes. Tecnología seleccionada: **Machine Learning aplicado a analítica
predictiva**.

---

## Qué demuestra

Que con los datos que el sistema **ya registra** —cada escaneo, visita y clic,
con su fecha, en la tabla `evento`— se puede estimar la actividad de la próxima
semana de un negocio con menos error que una previsión ingenua.

El criterio se fija **antes** de mirar los resultados: el modelo solo se adopta
si reduce el error medio absoluto al menos un **15 %** frente a la línea base.

### Resultados medidos

| | |
|---|---|
| Línea base (repetir la semana anterior) | MAE **1,68** |
| Suelo teórico (ruido irreducible) | 1,12 |
| Modelo: día de la semana + tendencia | MAE **1,40** |
| **Mejora** | **16,6 %** → supera el criterio |

El hallazgo que no se esperaba: **gana el modelo más simple**. Añadir los
rezagos —el valor de ayer, el del mismo día de la semana pasada— baja la mejora
al 8,1 % y deja de cumplir el criterio. No aportan información nueva: repiten el
patrón semanal que ya dan las columnas del día, pero contaminado con el ruido de
aquel día concreto.

## Qué NO demuestra

**Que hoy se pueda aplicar.** Ningún perfil del sistema tiene las 8 semanas de
historia que el modelo necesita: el que más acumula tiene 2.

| Negocio | Semanas | Decisión |
|---|---|---|
| Panadería La Espiga | 2 | faltan 6 semanas |
| QR Empresarial | 1 | faltan 7 semanas |
| Floristería Girasoles | 1 | faltan 7 semanas |
| Negocio Observado | 1 | faltan 7 semanas |

Y hay algo más de fondo que la escasez: esos eventos vienen del desarrollo y de
los ensayos de grabación, **no de personas escaneando un código real**. El reloj
no empieza a correr hasta que la aplicación esté en uso.

Por eso el modelo se valida sobre una **serie simulada** con un patrón conocido.
Eso prueba que el método y la tubería funcionan; no prueba que un negocio
concreto tenga esa actividad.

---

## Cómo ejecutarlo

### 1. El cuaderno (no necesita nada instalado ni descargado)

Ábrelo directamente desde este repositorio:

**[Abrir en Google Colab](https://colab.research.google.com/github/JECAOR/qr-empresarial/blob/main/poc-prevision/prevision-prueba-de-concepto.ipynb)**

Y pulsa **Entorno de ejecución → Ejecutar todas**.

Tarda menos de un minuto. `pandas`, `scikit-learn`, `numpy` y `matplotlib` ya
vienen instalados en Colab: no hay que instalar nada, ni en tu equipo ni en el
servidor.

No hace falta subir ningún archivo. La serie con la que se valida el modelo se
genera dentro del cuaderno, y los datos reales los lee del CSV que está en este
repositorio.

### 2. Actualizar los datos reales (opcional)

El `eventos.csv` de esta carpeta es una foto de la tabla `evento`. Para
refrescarla:

```bash
node poc-prevision/exportar-eventos.mjs
```

El exportador necesita el `.env` del backend —lee de ahí las credenciales de
MySQL— y reutiliza sus dependencias, así que no hay que instalar nada aparte.

Colab no puede conectarse a la base de datos, que vive en `localhost`, y
exponer MySQL a internet para salvar eso sería mala idea además de innecesario:
son treinta filas. Por eso el dato viaja como CSV y no como conexión.

La celda que lo carga prueba tres orígenes en orden: un `eventos.csv` subido a
la sesión de Colab, el de este repositorio, y por último las cifras ya medidas.
Así el cuaderno corre entero aunque no haya red.

---

## Qué hay en esta carpeta

| Archivo | Qué es |
|---|---|
| `prevision-prueba-de-concepto.ipynb` | la prueba de concepto: 11 celdas de código, ejecutables de principio a fin |
| `exportar-eventos.mjs` | vuelca la tabla `evento` a CSV para la parte con datos reales |
| `eventos.csv` | los 30 eventos reales exportados el 11/12/2026 |

---

## Cómo se integraría en el proyecto

Hoy **no está integrado**, y es deliberado: el enunciado admite un componente
independiente, y así el proyecto principal se queda intacto con sus pruebas en
verde.

Si el modelo se adoptara, la ruta sería:

1. **Una tabla `prevision`** con el perfil, la fecha de cálculo, el valor
   estimado y su margen.
2. **Una tarea semanal en `backend/src/tareas/`**, el mismo patrón que ya usa el
   envío del resumen por correo: corre fuera del servidor web, calcula y guarda.
3. **Un endpoint** en el módulo de estadísticas que solo lee esa tabla. La
   petición del navegador nunca entrena ni calcula.
4. **La pantalla de Actividad**, mostrando el rango junto a las cifras actuales.

El modelo elegido es una regresión lineal con diez coeficientes: llevarla a
JavaScript dentro de la tarea que ya existe son unas pocas decenas de líneas, y
el servidor sigue con un solo entorno de ejecución.

## Limitaciones

- **Horizonte único**: predice siete días, no por enlace ni a más largo plazo.
- **No explica las causas** de una subida o una caída, solo las estima.
- **No anticipa lo que no está en los datos**: una feria en el barrio o un
  festivo no aparecen en la serie y por tanto no se prevén.
- **Sin reentrenamiento automático**: el cuaderno se ejecuta a mano.
- **Sesgo conocido**: el modelo tiende a quedarse corto cuando la serie crece,
  porque extrapola la tendencia linealmente. Es visible en la gráfica de
  validación y es la razón de mostrar siempre un rango y no una cifra.

## Datos personales

La previsión se calcula sobre eventos **agregados por perfil de negocio**. La
tabla `evento` no guarda nada que identifique a quien escanea: ni IP, ni
identificador de dispositivo, ni agente de usuario. Esa decisión viene del
diseño original del sistema y conviene mantenerla, porque es lo que deja el
tratamiento fuera del alcance más exigente de la Ley 1581 de 2012.

El `eventos.csv` que genera el exportador tampoco contiene nada de eso: solo
fecha, tipo de evento, identificador de perfil, nombre del negocio e
identificador de enlace.
