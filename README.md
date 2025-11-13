# 🎨 Dibujos para Entrenamiento de Red Neuronal

Aplicación web para recolectar dibujos de figuras geométricas y entrenar redes neuronales con ellos.

Dibuja figuras en un canvas de 280x280px que se reducen automáticamente a 28x28px y se guardan en Supabase Storage para crear datasets de entrenamiento.

![Status](https://img.shields.io/badge/status-active-success.svg)
![React](https://img.shields.io/badge/React-19.2.0-blue.svg)
![Vite](https://img.shields.io/badge/Vite-7.2.2-purple.svg)
![Supabase](https://img.shields.io/badge/Supabase-Storage-green.svg)

---

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías](#️-tecnologías)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Instalación](#-instalación)
- [Configuración de Supabase](#-configuración-de-supabase)
- [Ejecución](#-ejecución)
- [Uso](#-uso)
- [Arquitectura](#-arquitectura)
- [Próximos Pasos](#-próximos-pasos)

---

## ✨ Características

- ✏️ **Canvas de dibujo interactivo** - Dibuja con mouse o touch
- 🎯 **8 figuras geométricas** - Cuadrado, Triángulo, Círculo, X, Estrella, Rectángulo, Semicírculo, Rombo
- 📏 **Reducción automática** - De 280x280px a 28x28px (formato estándar para ML)
- ☁️ **Almacenamiento en la nube** - Supabase Storage
- 📊 **Contador de dibujos** - Tracking por categoría
- 👁️ **Vista previa** - Visualización del dibujo reducido
- 🎨 **Interfaz moderna** - Diseño limpio y responsive

---

## 🛠️ Tecnologías

- **Framework**: [React](https://react.dev/) 19.2.0
- **Build Tool**: [Vite](https://vitejs.dev/) 7.2.2
- **Backend as a Service**: [Supabase](https://supabase.com/)
- **Iconos**: [Lucide React](https://lucide.dev/)
- **Lenguaje**: JavaScript (ES6+)

---

## 📁 Estructura del Proyecto

```
Dibujos-Entrenamiento-Red-Neuronal/
├── frontend/
│   ├── src/
│   │   ├── DrawingApp.jsx      # Componente principal con canvas
│   │   ├── supabaseClient.js   # Cliente de Supabase
│   │   ├── main.jsx            # Punto de entrada React
│   │   └── index.css           # Estilos globales
│   ├── index.html              # HTML base
│   ├── vite.config.js          # Configuración de Vite
│   ├── package.json            # Dependencias
│   ├── .env                    # Variables de entorno (credenciales)
│   ├── .env.example            # Plantilla de variables
│   └── .gitignore              # Archivos ignorados por Git
├── SUPABASE_SETUP.md           # Guía detallada de configuración
└── README.md                   # Este archivo
```

---

## 🚀 Instalación

### Requisitos Previos

- **Node.js** >= 18.0.0
- **npm** o **yarn**
- Cuenta gratuita en [Supabase](https://supabase.com)

### 1. Clonar el repositorio

```bash
git clone https://github.com/Janiopi/Dibujos-Entrenamiento-Red-Neuronal.git
cd Dibujos-Entrenamiento-Red-Neuronal
```

### 2. Instalar dependencias

```bash
cd frontend
npm install
```

**Dependencias instaladas:**
- `react` & `react-dom` - Framework UI
- `@supabase/supabase-js` - Cliente de Supabase
- `lucide-react` - Iconos
- `vite` & `@vitejs/plugin-react` - Build tools

---

## ☁️ Configuración de Supabase

### Paso 1: Crear Proyecto en Supabase

1. Ve a [https://supabase.com](https://supabase.com)
2. Inicia sesión o crea una cuenta (gratis)
3. Click en **"New Project"**
4. Configura:
   - **Name**: `dibujos-ia` (o tu preferencia)
   - **Database Password**: Crea una segura y guárdala
   - **Region**: South America (São Paulo) o la más cercana
   - **Pricing Plan**: **Free** (gratis)
5. Click **"Create new project"** y espera 1-2 minutos

### Paso 2: Obtener Credenciales

1. En tu proyecto, ve a **Settings** (⚙️) → **API**
2. Copia estos valores:
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: La clave larga que empieza con `eyJ...`

### Paso 3: Crear Storage Bucket

1. En el menú lateral → **Storage**
2. Click **"Create a new bucket"**
3. Configura:
   - **Name**: `drawings`
   - **Public bucket**: ✅ **Marca esta opción**
4. Click **"Create bucket"**

### Paso 4: Configurar Políticas de Seguridad (RLS)

#### Política 1: Permitir Subidas

1. Entra al bucket `drawings` → **Policies** → **"New Policy"**
2. **"For full customization"** → **"Create policy"**
3. Configura:
   - **Policy name**: `Allow public uploads`
   - **Allowed operation**: ☑️ **INSERT**
   - **Target roles**: `public`
   - **WITH CHECK expression**: `true`
4. **Save policy**

#### Política 2: Permitir Descargas

1. **"New Policy"** de nuevo
2. Configura:
   - **Policy name**: `Allow public downloads`
   - **Allowed operation**: ☑️ **SELECT**
   - **Target roles**: `public`
   - **USING expression**: `true`
3. **Save policy**

### Paso 5: Configurar Variables de Entorno

Edita el archivo `frontend/.env`:

```bash
# frontend/.env
VITE_SUPABASE_URL=https://tu-proyecto-real.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ey...
```

⚠️ **IMPORTANTE**: Reemplaza con tus credenciales reales del Paso 2.

> 📝 **Nota**: El archivo `.env` está en `.gitignore` y NO se subirá a Git por seguridad.

---

## ▶️ Ejecución

### Modo Desarrollo

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Build para Producción

```bash
cd frontend
npm run build
```

Los archivos se generarán en `frontend/dist/`

### Preview del Build

```bash
npm run preview
```

---

## 💡 Uso

### 1. Seleccionar Figura
Usa el menú desplegable para elegir la figura que vas a dibujar.

### 2. Dibujar
Dibuja con el mouse o con el dedo (en dispositivos táctiles) en el canvas blanco.

### 3. Guardar
Click en **"Guardar"** para subir el dibujo a Supabase.
- Se reduce automáticamente a 28x28px
- Se guarda en formato PNG
- Se organiza por carpetas según la figura

### 4. Limpiar
Click en **"Limpiar"** para borrar el canvas y empezar de nuevo.

### 5. Vista Previa
Observa cómo se ve tu dibujo en 28x28px (el tamaño que usará la red neuronal).

---

## 🏗️ Arquitectura

### Flujo de Datos

```
┌─────────────┐
│   Usuario   │
└──────┬──────┘
       │ Dibuja
       ▼
┌─────────────────────────┐
│  Canvas (280x280px)     │
│  DrawingApp.jsx         │
└──────────┬──────────────┘
           │ Click "Guardar"
           ▼
┌─────────────────────────┐
│ Reducción a 28x28px     │
│ Conversión a Blob       │
└──────────┬──────────────┘
           │
           ▼
┌─────────────────────────┐
│  Supabase Client        │
│  supabaseClient.js      │
└──────────┬──────────────┘
           │ Upload
           ▼
┌─────────────────────────┐
│  Supabase Storage       │
│  Bucket: drawings/      │
│  ├── Cuadrado/          │
│  ├── Triangulo/         │
│  ├── Circulo/           │
│  └── ...                │
└─────────────────────────┘
```

### Estructura de Storage en Supabase

```
drawings/
├── Cuadrado/
│   ├── 1699999999999_abc123.png
│   └── 1699999999999_def456.png
├── Triangulo/
│   └── 1699999999999_xyz789.png
├── Circulo/
├── X/
├── Estrella/
├── Rectangulo/
├── Semicirculo/
└── Rombo/
```

Cada imagen:
- 📏 Tamaño: 28x28 píxeles
- 📦 Formato: PNG
- 🏷️ Nombre: `timestamp_randomid.png`

---

## 🔧 Solución de Problemas

### Error: "supabaseUrl is required"

**Causa**: Variables de entorno no configuradas

**Solución**:
1. Verifica que el archivo `frontend/.env` existe
2. Asegúrate de tener las credenciales correctas
3. Reinicia el servidor de Vite (`Ctrl+C` y `npm run dev`)

### Error: "new row violates row-level security policy"

**Causa**: Políticas RLS no configuradas correctamente

**Solución**:
1. Ve a Supabase → Storage → bucket `drawings` → Policies
2. Verifica que creaste las 2 políticas (INSERT y SELECT)
3. Asegúrate que el bucket sea **público**

### Las imágenes no se ven en Supabase

**Causa**: Bucket no es público

**Solución**:
1. Ve a Storage → `drawings` → Settings
2. Marca **"Public bucket"**
3. Guarda los cambios

### Pantalla en blanco al ejecutar

**Causa**: Falta lucide-react

**Solución**:
```bash
cd frontend
npm install lucide-react
```

---

## 🎯 Próximos Pasos

### Fase 1: Recolección de Datos ✅ (Completado)
- [x] Canvas de dibujo
- [x] Integración con Supabase
- [x] Reducción automática a 28x28
- [x] Categorización por figuras

### Fase 2: Entrenamiento (Siguiente)
- [ ] Descargar dataset de Supabase
- [ ] Script Python para entrenamiento
- [ ] Modelo con TensorFlow/Keras
- [ ] Evaluación y métricas

### Fase 3: Predicción (Futuro)
- [ ] Backend para inferencia
- [ ] Integrar modelo entrenado
- [ ] API de predicción
- [ ] Visualización de resultados

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Añadir nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

## 👤 Autor

**Janiopi**
- GitHub: [@Janiopi](https://github.com/Janiopi)
- Proyecto: [Dibujos-Entrenamiento-Red-Neuronal](https://github.com/Janiopi/Dibujos-Entrenamiento-Red-Neuronal)

---

## 📚 Documentación Adicional

- [Guía detallada de configuración de Supabase](./SUPABASE_SETUP.md)
- [Documentación de Supabase](https://supabase.com/docs)
- [Documentación de Vite](https://vitejs.dev/)
- [Documentación de React](https://react.dev/)

---

## 🙏 Agradecimientos

- [Supabase](https://supabase.com) - Por el excelente BaaS gratuito
- [Lucide](https://lucide.dev) - Por los iconos
- [Vite](https://vitejs.dev) - Por la increíble velocidad de desarrollo

---

**⭐ Si este proyecto te fue útil, considera darle una estrella en GitHub!**
   mkdir drawing-app && cd drawing-app
   mkdir backend && cd backend
   npm init -y
   ```
3. Instala las dependencias necesarias
   ```bash
   npm install express cors multer @supabase/supabase-js
   npm install nodemon --save-dev
   ```
4. Copia el archivo `server.js` a la carpeta backend
5. Actualiza `supabaseUrl` y `supabaseKey` con tus credenciales reales de Supabase
6. Agrega el script de inicio en el archivo `package.json`:
   ```json
   "scripts": {
     "start": "node server.js",
     "dev": "nodemon server.js"
   }
   ```

#### 3. Configuración del Frontend

1. En una nueva terminal, crea una aplicación React
   ```bash
   cd ..
   npx create-react-app frontend
   cd frontend
   ```
2. Instala las dependencias necesarias
   ```bash
   npm install @supabase/supabase-js lucide-react tailwindcss
   ```
3. Configura Tailwind CSS (opcional pero recomendado para la interfaz)
   ```bash
   npx tailwindcss init
   ```
4. Copia los archivos `DrawingApp.jsx` y `supabaseClient.js` a la carpeta `src`
5. Actualiza `supabaseUrl` y `supabaseKey` en `supabaseClient.js` con tus credenciales reales
6. Modifica `App.jsx` para incluir el componente `DrawingApp`

## Ejecución del proyecto

1. Inicia el backend
   ```bash
   cd backend
   npm run dev
   ```
2. En otra terminal, inicia el frontend
   ```bash
   cd frontend
   npm start
   ```
3. Accede a la aplicación en `http://localhost:3000`

## Estructura de almacenamiento en Supabase

Los dibujos se guardan en el bucket `drawings` con la siguiente estructura:

```
drawings/
├── Cuadrado/
│   ├── 1699123456789.png
│   └── ...
├── Triángulo/
│   ├── 1699123456790.png
│   └── ...
├── X/
│   ├── 1699123456791.png
│   └── ...
└── Círculo/
    ├── 1699123456792.png
    └── ...
```

Cada archivo se guarda con un timestamp como nombre, dentro de la carpeta correspondiente a su forma.

## Integración con entrenamiento de red neuronal

Para usar los dibujos guardados en el entrenamiento de una red neuronal:

1. Descarga los archivos desde Supabase Storage organizados por carpeta (cada carpeta representa una clase)
2. Procesa las imágenes para convertirlas en tensores o matrices de 28x28 píxeles
3. Etiqueta cada imagen según la carpeta de la que proviene
4. Entrena tu modelo de red neuronal con estos datos

## Características clave

- Lienzo de dibujo con un tamaño visible cómodo (280x280) que se escala a 28x28 para guardar
- Vista previa del dibujo a 28x28 píxeles
- Selección de forma a dibujar
- Guardado automático en la carpeta correspondiente
- Contador de dibujos guardados por categoría
- API backend para manejar la subida de archivos a Supabase

## Mejoras potenciales

1. Autenticación de usuarios para seguimiento de quién dibuja qué
2. Validación de dibujos para asegurar calidad
3. Herramienta de retroalimentación que muestre si el dibujo es reconocible
4. Implementación de un entrenamiento en tiempo real de la red neuronal
5. Vista previa de los dibujos ya guardados
6. Opción para descargar el dataset completo