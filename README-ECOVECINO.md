# 🌱 EcoVecino Cusco

## Aplicación de Gestión de Residuos Sólidos - Av. Ejército, Cusco

Una aplicación web moderna para ayudar a los vecinos de la Av. Ejército en Cusco a gestionar mejor sus residuos sólidos, promoviendo prácticas ambientales sostenibles y fomentando la participación comunitaria.

## ✨ Características Principales

### 1. 🗺️ Mapa de Puntos de Depósito

- Visualización interactiva de puntos de recolección en la Av. Ejército
- Información detallada de cada punto (dirección, tipos de residuos aceptados)
- Vista de lista y mapa con Leaflet
- Clasificación por tipo: Orgánicos, Reciclaje, General

### 2. ⏰ Horarios de Recolección

- Calendario completo de días y horarios de recolección
- Información por zonas de la Av. Ejército
- Sistema de notificaciones (próximamente funcional)
- Recordatorios antes del paso de los camiones recolectores

### 3. 📚 Educación Ambiental

- Guías detalladas sobre separación de residuos
- Información sobre impacto ambiental
- Videos educativos sobre:
  - Importancia del reciclaje
  - Consecuencias de la mala gestión
  - Compostaje en casa
  - Buenas prácticas vecinales
- Infografías y datos impactantes

### 4. 💬 Foro de Organización Vecinal

- Espacio para propuestas de la comunidad
- Coordinación de jornadas de limpieza
- Tablón de anuncios para eventos
- Sistema de reportes de problemas
- Galería de logros comunitarios

### 5. 🏆 Sistema de Incentivos

- Gamificación con puntos y medallas
- Ranking de vecinos más activos
- Niveles: Bronce, Plata, Oro
- Logros desbloqueables
- Recompensas canjeables:
  - Plantación de árboles
  - Polos exclusivos
  - Certificados municipales

## 🛠️ Tecnologías Utilizadas

- **Framework**: Next.js 16 (App Router)
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS v4
- **Mapas**: Leaflet + React Leaflet
- **Iconos**: Lucide React
- **Lenguaje**: TypeScript
- **Runtime**: Node.js

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Abrir en el navegador
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
garbageapp/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Página principal (Mapa)
│   │   ├── horarios/page.tsx     # Horarios de recolección
│   │   ├── educacion/page.tsx    # Contenido educativo
│   │   ├── foro/page.tsx         # Foro vecinal
│   │   ├── incentivos/page.tsx   # Sistema de gamificación
│   │   ├── layout.tsx            # Layout principal
│   │   └── globals.css           # Estilos globales
│   ├── components/
│   │   ├── Navigation.tsx        # Barra de navegación
│   │   ├── MapComponent.tsx      # Componente de mapa
│   │   └── ui/                   # Componentes de shadcn/ui
│   └── lib/
│       └── utils.ts              # Utilidades
├── public/                       # Archivos estáticos
├── package.json
└── README.md
```

## 🚀 Uso de la Aplicación

### Mapa de Puntos de Depósito

Navega a la página principal para ver un mapa interactivo con todos los puntos donde puedes depositar tus residuos. Haz clic en cada marcador para ver detalles específicos.

### Horarios de Recolección

Consulta los horarios de recolección según tu zona en la Av. Ejército. Activa las notificaciones para recibir recordatorios.

### Educación Ambiental

Aprende sobre separación correcta de residuos, impacto ambiental y mejores prácticas. Mira videos educativos y consulta infografías.

### Foro Vecinal

Participa en las discusiones, propone jornadas de limpieza, reporta problemas y coordina con tus vecinos.

### Sistema de Incentivos

Gana puntos por participar en actividades, desbloquea logros y canjea recompensas. Compite amigablemente con otros vecinos.

## 🎯 Funcionalidades por Implementar

- [ ] Backend con base de datos real
- [ ] Autenticación de usuarios
- [ ] Sistema de notificaciones push
- [ ] Integración con API municipal
- [ ] Modo oscuro completo
- [ ] App móvil (React Native)
- [ ] Chat en tiempo real
- [ ] Subida de imágenes en el foro
- [ ] Reportes con geolocalización
- [ ] Analytics de participación

## 🌍 Impacto Esperado

- Reducción de residuos en las calles
- Mayor participación ciudadana
- Educación ambiental efectiva
- Comunidad más organizada
- Mejora en la gestión municipal

## 📝 Licencia

Este proyecto está bajo la Licencia MIT.

## 🙏 Agradecimientos

- A los vecinos de la Av. Ejército por su participación
- A la comunidad de desarrolladores de Next.js y shadcn/ui
- A todos los que trabajan por un Cusco más limpio

---

Hecho con 💚 para un Cusco más limpio y sostenible
