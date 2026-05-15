# SECURITY_NOTES

## Principio rector

Mínimo privilegio. SIEMPRE.

## Usuarios definidos

- `root admin`: administración global
- `app_user`: `readWrite` solo sobre `ops_lab`
- `backup_user`: permisos para backup/restore
- `readonly_user`: lectura solamente

## Por qué NO usar root desde la API

Porque la API no necesita administrar la instancia. Necesita leer y escribir datos de negocio. Nada más.

Si usás root:

- ampliás superficie de impacto
- exponés credenciales críticas en la app
- habilitás acciones destructivas innecesarias

## Recomendaciones

- Rotar credenciales regularmente
- Mantener `.env` fuera del control de versiones
- Limitar exposición de puertos en servidores reales
- Restringir IPs en Atlas
- Guardar backups cifrados si salen del host
- Revisar `audit_logs` para trazabilidad básica
