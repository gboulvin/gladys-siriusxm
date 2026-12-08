# SiriusXM

Radio satelital: vea lo que suena en su canal SiriusXM.

## Instalación

1. En Gladys, abra **Integraciones** y luego la tienda de integraciones externas.
2. Busque **SiriusXM** y haga clic en **Instalar**.
3. Espere a que arranque el contenedor: la integración aparece en la lista.

## Configuración

Abra la pestaña **Configuración** y rellene:

- **Canal**: el identificador del canal de SiriusXM a seguir (por defecto `siriusxmhits1`).
- **Intervalo de actualización**: cada cuánto se lee la canción actual, en segundos (60 a 3600).

La integración consulta la nube de SiriusXM: necesita Internet y funciona donde el servicio sea accesible. No se pide ninguna cuenta.

## Uso

Vaya a **Descubrimiento** y añada el dispositivo **SiriusXM**: expone el estado de reproducción, el título y el artista del canal (solo lectura).

## Escenas y paneles

- **Disparador** _Canción cambiada_: se activa cuando el canal empieza una nueva canción. Filtro opcional por artista; variables `title`, `artist` y `channel`.
- **Acción** _Leer la canción actual_: lee la canción actual de un canal (el configurado por defecto) y devuelve `title`, `artist` y `playing` a las acciones siguientes.
- **Widget** _Reproduciendo ahora_: título, artista, canal y un botón de actualización.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra un issue en el [repositorio de GitHub](https://github.com/gboulvin/gladys-siriusxm/issues).
