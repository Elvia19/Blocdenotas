# 📝 Bloc de Notas Online

**Proyecto Final - Programación Web**  
**Autores:** Elvia Guit & Neftali Alegría  
**Tecnologías:** Angular 17 + Firebase Realtime Database (REST API)

---

## 📋 Descripción

Aplicación web tipo "Bloc de Notas Online" desarrollada con Angular 17 (Standalone Components) y Firebase Realtime Database. Implementa un CRUD completo de notas mediante la API REST de Firebase, **sin usar el SDK oficial de Firebase**.

---

## 🚀 Requisitos Previos

Antes de correr el proyecto, asegúrate de tener instalado:

- **Node.js** versión 18 o superior → [nodejs.org](https://nodejs.org)
- **Angular CLI** versión 17 → instalarlo con:
  ```bash
  npm install -g @angular/cli@17
  ```
- Una cuenta en **Firebase** con un proyecto creado

---

## ⚙️ Configuración de Firebase

### Paso 1: Crear proyecto en Firebase
1. Ve a [console.firebase.google.com](https://console.firebase.google.com)
2. Haz clic en **"Agregar proyecto"**
3. Ponle un nombre (ej: `bloc-notas-elvia-neftali`)
4. Continúa y crea el proyecto

### Paso 2: Activar Realtime Database
1. En el menú lateral, busca **"Realtime Database"**
2. Haz clic en **"Crear base de datos"**
3. Selecciona la ubicación más cercana
4. En las reglas de seguridad, elige **"Modo de prueba"** (permite lectura y escritura)
5. Haz clic en **"Habilitar"**

### Paso 3: Copiar la URL de tu base de datos
- La URL se ve así: `https://TU-PROYECTO-default-rtdb.firebaseio.com`
- Cópiala

### Paso 4: Configurar la URL en el proyecto
Abre el archivo:
```
src/environments/environment.ts
```
Y reemplaza la URL con la tuya:
```typescript
export const environment = {
  production: false,
  firebaseUrl: 'https://TU-PROYECTO-default-rtdb.firebaseio.com'
};
```

También edita `src/environments/environment.prod.ts` con la misma URL.

### Paso 5: Configurar reglas de Firebase (importante)
En Firebase Console → Realtime Database → Reglas, pega esto:
```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```
Luego haz clic en **"Publicar"**.

---

## 📦 Instalación y Ejecución

### 1. Clonar o descargar el proyecto
```bash
# Si usas Git:
git clone https://github.com/TU-USUARIO/bloc-notas-online.git
cd bloc-notas-online

# O simplemente entra a la carpeta del proyecto
cd bloc-notas-online
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Correr en modo desarrollo
```bash
ng serve
```

O también:
```bash
npm start
```

### 4. Abrir en el navegador
Ve a: **http://localhost:4200**

---

## 🏗️ Compilar para producción
```bash
ng build
```
Los archivos se generan en la carpeta `dist/`

---

## 📁 Estructura del Proyecto

```
src/
├── app/
│   ├── components/
│   │   ├── sidebar/           # Panel lateral con lista de notas
│   │   ├── toolbar/           # Barra superior con título y acciones
│   │   ├── note-editor/       # Editor WYSIWYG con Quill
│   │   ├── confirm-dialog/    # Diálogo de confirmación al eliminar
│   │   └── spinner/           # Indicador de carga
│   ├── models/
│   │   └── nota.model.ts      # Interfaces TypeScript
│   ├── services/
│   │   └── notas.service.ts   # Servicio con llamadas HTTP a Firebase
│   ├── app.component.ts       # Componente raíz
│   ├── app.config.ts          # Configuración de providers
│   └── app.routes.ts          # Rutas
├── environments/
│   ├── environment.ts         # Config desarrollo (URL Firebase aquí)
│   └── environment.prod.ts    # Config producción
└── styles.scss                # Estilos globales
```

---

## 🔧 Funcionalidades

| Funcionalidad | Estado |
|---|---|
| ✅ Crear notas | Implementado |
| ✅ Editar notas (título + contenido) | Implementado |
| ✅ Eliminar notas con confirmación | Implementado |
| ✅ Listar notas en panel lateral | Implementado |
| ✅ Editor WYSIWYG (Quill) | Implementado |
| ✅ Negrita, cursiva, subrayado | Implementado |
| ✅ Cambio de fuente y tamaño | Implementado |
| ✅ Alineación de texto | Implementado |
| ✅ Listas ordenadas y sin ordenar | Implementado |
| ✅ Inserción de enlaces | Implementado |
| ✅ Persistencia en Firebase REST API | Implementado |
| ✅ Spinner de carga | Implementado |
| ✅ Confirmación antes de eliminar | Implementado |
| ✅ Búsqueda de notas | Implementado |
| ✅ Manejo de errores | Implementado |
| ✅ Diseño responsive | Implementado |

---

## 🌐 API REST de Firebase utilizada

```
GET    https://PROYECTO.firebaseio.com/notas.json        → Listar notas
POST   https://PROYECTO.firebaseio.com/notas.json        → Crear nota
PATCH  https://PROYECTO.firebaseio.com/notas/{id}.json   → Actualizar nota
DELETE https://PROYECTO.firebaseio.com/notas/{id}.json   → Eliminar nota
```

**Nota:** Se usa `HttpClient` de Angular para todas las peticiones. No se utiliza Firebase SDK ni AngularFire.

---

## 🎨 Tecnologías y Librerías

- **Angular 17** - Framework principal (Standalone Components)
- **TypeScript** - Lenguaje de programación
- **Angular HttpClient** - Para llamadas REST a Firebase
- **ngx-quill + Quill.js** - Editor de texto enriquecido (WYSIWYG)
- **Firebase Realtime Database** - Base de datos (via REST API)
- **SCSS** - Estilos

---

## 👨‍💻 Autores

**Elvia Guit** & **Neftali Alegría**  
Proyecto Final - Programación Web
