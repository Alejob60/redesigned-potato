# 🛡️ CONFIGURACIÓN DE SEGURIDAD ORBITAL PRIME

## Variables de Entorno Requeridas

### 🔑 Seguridad Principal
- **APP_SECRET_KEY**: Clave maestra para autenticación API
  - Valor local: `sk_dev_local_testing_key_12345`
  - En producción: Generar clave segura de 32+ caracteres

### ☁️ Variables Futuras para Cloud
- **LEDGER_CONNECTION_STRING**: Conexión al blockchain de auditoría
- **STORAGE_ACCOUNT_KEY**: Credenciales para almacenamiento en la nube

## Autenticación API

### Header Obligatorio
```
x-api-key: sk_dev_local_testing_key_12345
```

### Respuestas de Seguridad
- **401 Unauthorized**: API key inválida o no proporcionada
- **200 OK**: Acceso concedido, procesamiento exitoso

## Pruebas de Seguridad

### ✅ Prueba válida:
```bash
curl -X POST http://localhost:7071/api/anonymize \
  -H "x-api-key: sk_dev_local_testing_key_12345" \
  -H "x-client-id: TEST_CLIENT" \
  -H "Content-Type: image/jpeg" \
  --data-binary "@test_image.jpg"
```

### ❌ Prueba inválida:
```bash
curl -X POST http://localhost:7071/api/anonymize \
  -H "x-api-key: clave-incorrecta" \
  -H "x-client-id: TEST_CLIENT" \
  (Devuelve 401 Unauthorized)
```

## Despliegue en Producción

1. **Azure Key Vault**: Almacenar secretos
2. **Managed Identity**: Autenticación sin credenciales quemadas
3. **Application Gateway**: WAF para protección adicional
4. **Monitoring**: Azure Monitor para logs de seguridad

---
*Generado por tu IA personal - Orbital Prime Security Framework*