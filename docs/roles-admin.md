# Primera etapa del panel administrativo

`/admin` es la base protegida del futuro panel, no un CRUD ya terminado. Los módulos pendientes están etiquetados como tales y no muestran métricas inventadas.

- Un visitante ve acceso al login. Un perfil autenticado consulta `/api/admin/access`; la API debe autorizar `admin:access`.
- Una respuesta 401/403 o un error de red no habilitan contenido. La caché distingue cuenta y rol.
- La navegación muestra “Panel” a administradores activos. Esto es comodidad de UI, no autorización: cada endpoint del backend verifica permisos.
- Los componentes servidor que se agreguen al panel tampoco deberán consultar datos privados confiando en este guard de cliente: deberán autenticar sus propias consultas.
- `EMPLOYEE` está preparado en tipos y migración backend, con mínimos permisos hasta definir tareas. `ENTREPRENEUR` sigue siendo el identificador técnico de revendedor.

## Orden de trabajo restante

1. CRUD de usuarios y cambios de rol auditados.
2. Formularios de categorías/productos sobre la API existente.
3. Imágenes por presentación 100 ml/250 ml; precio, stock y carrito por variante.
4. Dos secciones generales configurables y secciones exclusivas para revendedores.
5. Combos emprendedor/mayorista y selección masiva.
6. Encargos de revendedores, sin descontar stock ni contarlos como ventas.
7. Registro de ventas confirmadas y dashboard con gráficos.
8. Proveedor de imágenes, secretos y despliegue VPS.

El plan detallado y comparación de almacenamiento están en el [repositorio backend, rama de roles](https://github.com/reddodragon/equilibrame-back/tree/work/roles-foundation/docs). Pagos y envíos permanecen pendientes.

Validación local sin build: `npm test`, `npm run lint`, `npm run typecheck`. La migración de EMPLOYEE se prepara en el backend; no fue aplicada en esta entrega.
