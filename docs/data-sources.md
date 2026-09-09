# Datos de demostración y conexión real

El catálogo ya consulta la API: sus productos actuales son ejemplos guardados en PostgreSQL. No hay que reescribir las tarjetas cuando se carguen productos reales.

## Ferias: una fuente explícita

En `.env.local`, `NEXT_PUBLIC_FAIRS_SOURCE="demo"` muestra dos ejemplos de solo lectura. La pantalla lo informa y no permite crear, editar, borrar ni subir flyers en ese modo. No se mezclan ejemplos con registros reales.

Cuando se decida usar las ferias de la base:

1. Cambiar a `NEXT_PUBLIC_FAIRS_SOURCE="api"`.
2. Reiniciar `next dev`. Las variables públicas se incorporan al cliente; nunca deben contener secretos.
3. Entrar como administrador para gestionar registros reales. Si la API devuelve una lista vacía, se muestra el estado vacío. Si falla, se informa el error y se permite reintentar.

Sin la variable, la fuente predeterminada es `api`. Un valor desconocido falla explícitamente; no habilita mocks accidentalmente.

## Separación de responsabilidades

- Contrato: `Fair` / `CreateFairInput`, independiente de la pantalla.
- Datos de ejemplo: módulo demo cargado únicamente al solicitar esa fuente.
- Repositorio: `FairsRepository` mantiene la misma interfaz para las dos fuentes; demo rechaza todas las escrituras también a nivel de servicio.
- Hook: centraliza consultas y claves de caché por fuente.
- UI: muestra carga, vacío, error y demostración; las ilustraciones están separadas.

La administración y el formulario todavía deben extraerse de la página en una siguiente unidad. Newsletter y puntos de venta siguen siendo prototipos, no integraciones reales.

## Comprobaciones sin build

`npm test`, `npm run lint` y `npm run typecheck`. Ninguno debe generar un build ni corregir archivos automáticamente.

Los `.env*`, claves privadas y dumps están ignorados; solo se versionan plantillas `.env*.example` sin secretos. `.gitignore` no elimina secretos que ya estuvieran en el historial: revisar antes de publicar.

Pagos y envíos quedan fuera de esta etapa.
