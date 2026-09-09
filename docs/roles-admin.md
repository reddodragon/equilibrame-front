# Primera etapa del panel administrativo

`/admin` es la base protegida del futuro panel, no un CRUD ya terminado. Los módulos pendientes están etiquetados como tales y no muestran métricas inventadas.

- Un visitante ve acceso al login. Un perfil autenticado consulta `/api/admin/access`; la API debe autorizar `admin:access`.
- Una respuesta 401/403 o un error de red no habilitan contenido. La caché distingue cuenta y rol.
- La navegación muestra “Panel” a administradores activos. Esto es comodidad de UI, no autorización: cada endpoint del backend verifica permisos.
- Los componentes servidor que se agreguen al panel tampoco deberán consultar datos privados confiando en este guard de cliente: deberán autenticar sus propias consultas.
- Solo existen `USER`, `ADMIN` y `ENTREPRENEUR` (revendedor). Se retiró el rol empleado y su migración local no aplicada.

## Orden de trabajo restante

1. CRUD de usuarios y cambios de rol auditados.
   Incorporar además el panel personal de usuario: perfil y direcciones, historial de compras, estado de envíos y eliminación de cuenta con confirmación/reautenticación.
   El carrito actual es solo memoria; implementar persistencia local para visitante y en DB para la cuenta, sincronización entre dispositivos y separación al cambiar de usuario.
2. Formularios de categorías/productos sobre la API existente.
3. Imágenes por presentación 100 ml/250 ml; precio, stock y carrito por variante.
4. Dos secciones generales configurables y secciones exclusivas para revendedores.
5. Combos emprendedor/mayorista y selección masiva.
6. Encargos de revendedores, sin descontar stock ni contarlos como ventas.
7. Registro de ventas confirmadas y dashboard con gráficos.
8. Proveedor de imágenes, secretos y despliegue VPS.

El plan detallado y comparación de almacenamiento están en el [repositorio backend, rama de roles](https://github.com/reddodragon/equilibrame-back/tree/work/roles-foundation/docs). Pagos y envíos permanecen pendientes.

Compras y envíos deben mostrar datos propios reales o estados vacíos/no disponibles, no ejemplos de seguimiento. La integración del transportista sigue pendiente. Eliminar una cuenta deberá revocar sus sesiones y aplicar una política explícita para sus datos e historial; no basta ocultar la cuenta.

Validación local sin build: `npm test`, `npm run lint`, `npm run typecheck`. La corrección a tres roles no requiere migrar la base local: la migración descartada nunca se aplicó.
