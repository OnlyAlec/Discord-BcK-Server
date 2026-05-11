# 🏛️ Arquitectura del Proyecto

Este documento describe la estructura de directorios y la arquitectura del bot de Discord. Mantener una estructura organizada y modular es clave para la escalabilidad a medida que el proyecto crece.

---

## 📂 Estructura de Directorios

El código fuente de la aplicación reside en el directorio `src/`. A continuación se detalla el propósito de cada subdirectorio y archivo clave:

### 🧩 `src/` (Raíz del código)
La base absoluta de la aplicación. TypeScript compilará el contenido de este directorio.

- 📄 **`index.ts`**
  - **Propósito:** Es el archivo principal y el punto de entrada de la aplicación. 
  - **Responsabilidad:** Debería contener únicamente la inicialización del cliente de Discord (`Client`), la carga inicial de variables, y la llamada a los handlers. No debe contener lógica pesada de comandos ni conexión a BD directa aquí.

- ⚙️ **`config/`**
  - **Propósito:** Configuración centralizada.
  - **Contenido:** Variables de entorno precesadas, configuraciones estáticas (IDs de roles, canales importantes), o archivos JSON/TS con configuraciones globales.

- 📦 **`components/`**
  - **Propósito:** Agrupa todas las interacciones de Discord que **no** son comandos.
  - **Subcarpetas:**
    - 🔘 `buttons/`: Lógica a ejecutar cuando un usuario presiona un botón.
    - 😃 `reactions/`: Lógica para el manejo de reacciones en mensajes.
    - 📝 *(Futuro)* `modals/`, `selectMenus/`

- ⌨️ **`commands/`**
  - **Propósito:** Contiene la lógica de todos los "Slash Commands" y comandos de prefijo (si aplican).
  - **Estructura:** Se recomienda dividir en subcarpetas por categorías (ej. `moderation/`, `fun/`, `utility/`).

- 📡 **`events/`**
  - **Propósito:** Escuchadores de eventos de la API de Discord.
  - **Contenido:** Archivos como `ready.ts` (cuando el bot inicia), `messageCreate.ts` (al enviar un mensaje) o `interactionCreate.ts` (al usar un comando/botón).

- ⚙️ **`handlers/`** (o Loaders)
  - **Propósito:** Lógica de inicialización y ruteo.
  - **Responsabilidad:** Los archivos aquí (ej. `eventHandler.ts`, `commandHandler.ts`) se encargan de leer dinámicamente las carpetas `events/` y `commands/` y cargarlos en la memoria del bot. Evitan que `index.ts` acumule miles de líneas de código.

- 🛠️ **`utils/`** (o Helpers)
  - **Propósito:** Funciones auxiliares y código reutilizable.
  - **Contenido:** Constructores de Embeds (`embedBuilder.ts`), loggers, formateadores de fecha, validaciones, etc. Si se repite más de dos veces en diferentes comandos, va aquí.

- 🏷️ **`types/`**
  - **Propósito:** Definiciones de tipos e interfaces globales de TypeScript.
  - **Contenido:** Definición estricta de cómo debe ser la estructura de un comando (`ICommand`), extensiones de tipos base de `discord.js` o tipos de tu lógica de negocio.

- 🗄️ **`database/`**
  - **Propósito:** Persistencia de datos.
  - **Contenido:** Conexión a la base de datos, esquemas/modelos (si usas Mongoose o Prisma), y funciones para guardar o recuperar información del servidor o de usuarios.

- 🔢 **`enums/`**
  - **Propósito:** Enumeraciones globales.
  - **Contenido:** Estados, constantes de texto, categorías predefinidas que evitan el uso de *magic strings* a lo largo del código.

---

## 🚀 Flujo de Ejecución (Lifecycle)

1. **`index.ts`** inicia el bot.
2. Llama a los **`handlers/`**.
3. El `eventHandler` carga y pone a un lado los escuchadores de **`events/`** (ej. `ready`).
4. El `commandHandler` lee los **`commands/`** y los guarda en una Colección local.
5. Cuando hay una interacción en Discord, se dispara el evento `interactionCreate` (en **`events/`**).
6. Este evento determina si es un comando (ejecutándolo desde **`commands/`**) o un botón (enrutándolo a **`components/buttons/`**), delegando la respuesta y usando herramientas de **`utils/`** y datos de **`database/`** de forma modular y limpia.
