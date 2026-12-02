# Verificación de Gestiora Web

La revisión se hizo sobre el checkout móvil en `C:\Users\john0\StudioProjects\Gestiora`. Los nombres de archivos corresponden a ese checkout. Esta carpeta web se puede desplegar por separado.

| Capacidad o flujo | Evidencia en el código fuente |
| --- | --- |
| Seguimiento del embarazo y fecha estimada de parto | `CalculatePregnancyAge.kt`, `PregnancyDatingViewModel.kt`, `PregnancyDashboard.kt`. |
| Desarrollo ilustrado, preguntas y biblioteca offline con favoritos | `BabyScreen.kt`, `BabyQuestions.kt`, `EducationalCatalogScreen.kt` y repositorio local de educación. Las fuentes educativas se abren mediante el manejador de enlaces del sistema. |
| Calendario, citas, recordatorios y notas | `CalendarScreen.kt`, `PersonalRemindersScreen.kt`, `PrenatalNotesScreen.kt`, `AndroidReminderScheduler.kt` e `IosReminderScheduler.kt`. Android puede mostrar ciertos detalles en notificaciones privadas y entrega una variante pública con menos información. |
| Consultas, peso y otros indicadores, condiciones, vacunas y exámenes | Repositorios y stores de `shared/data`, modelos de `shared/domain/models` y pantallas de registros de `shared/presentation/ui`. |
| Preferencias de idioma y medición | `SettingsScreen.kt`, recursos de español, inglés y francés, y ajustes de unidades en la UI de registros. |
| Registros clínicos locales, sin cuenta ni sincronización automática | `ClinicalDatabase.kt`, `ProtectedClinicalStorage.kt`, `AndroidClinicalPayloadCipher.kt` y `ClinicalCrypto.swift`. Se usan Android Keystore y Apple Keychain para las claves según la plataforma. |
| Exportación cifrada con contraseña y restauración al configurar | `BackupFile.kt`, `AndroidBackupControls.kt`, `IosBackupControls.kt` y `ClinicalCrypto.swift`. El guardado y la selección del archivo pasan por los selectores del sistema. |
| Permisos de producción Android | `androidApp/src/main/AndroidManifest.xml` declara notificaciones, vibración y recepción tras reinicio. `AndroidReminderScheduler.kt` implementa los avisos locales. La revisión del manifiesto fusionado final queda para el AAB que se envíe. |
| Anuncios e identificadores | La aplicación gratuita y Premium siguen el modelo sin anuncios. Los identificadores de instalación y del titular de Premium se usan para proteger y vincular el acceso comercial. El identificador del titular se comparte con Google Play al iniciar el pago. |
| Funciones Premium en Android | `PremiumScreen.kt`, `PlayPremiumBilling.kt`, `PremiumApi.kt` y `docs/BACKEND_INTEGRATION_STATUS.md` describen los registros avanzados y adjuntos, el diario, las estadísticas, el PDF y los flujos de compra y recuperación. La disponibilidad comercial depende de la configuración publicada. La app consulta Google Play para el catálogo y el servicio Premium verifica compras y acceso con el contrato de `docs/API_CONTRACT.md` del backend. |

## Antes de publicar

- Confirmar el AAB exacto y su manifiesto fusionado, dependencias, SDK y comportamiento de red. Mantener alineadas la política web, la política accesible en la app y las declaraciones de **Data safety**, anuncios y **Health apps**. La versión web refleja que los recordatorios pueden incluir detalles. Revisar que el texto que realmente verá el usuario dentro del build coincida.
- Confirmar la disponibilidad pública real por plataforma. Si se publica iOS, revisar por separado el build firmado, su comportamiento, sus declaraciones de privacidad y las fichas de la tienda.
- Confirmar que Jecsdev coincide con la identidad que figura en la ficha, que `https://jecsdev.com/` es el enlace comercial deseado y que el correo de `assets/contact.txt` recibe consultas de privacidad.
- Revisar países de distribución, audiencia, obligaciones aplicables y los plazos reales de conservación de contactos y logs. Verificar ajustes de Cloudflare y proveedor de correo, incluyendo si se habilitan analytics, cookies o logs adicionales. Mantener el texto del sitio al día con esos ajustes.
- Confirmar que las capturas usen solo datos de demostración que puedan publicarse. Las capturas están en inglés en las tres landings, con descripciones accesibles traducidas.
- Verificar que el dominio responda por HTTPS, que la política abra sin acceso ni restricciones geográficas y que corresponda poner el descargo médico en la ficha de la tienda. Estas comprobaciones dependen del despliegue y de Play Console.
- Mantener el envío del formulario desactivado hasta integrar y validar un endpoint. Actualizar la política antes de habilitarlo.

Fuentes oficiales: [User Data](https://support.google.com/googleplay/android-developer/answer/10144311), [Data safety](https://support.google.com/googleplay/android-developer/answer/10787469) y [Health Content and Services](https://support.google.com/googleplay/android-developer/answer/16679511).
