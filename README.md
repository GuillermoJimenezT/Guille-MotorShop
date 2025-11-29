Nombre del Proyecto: Guille MotorShop

Descripción General Sistema web integral para la gestión y venta de motocicletas. La aplicación permite a los clientes visualizar un catálogo en tiempo real y reservar vehículos, mientras que los administradores cuentan con un panel seguro para gestionar el inventario y visualizar las ventas. El sistema maneja el stock de forma automática mediante disparadores (triggers) en la base de datos para asegurar la integridad de la información.

Tecnologías Utilizadas

Frontend: React.js + Vite (Single Page Application).

Estilos: CSS3 Moderno (Grid/Flexbox) y Diseño Responsivo.

Iconografía: Lucide React.

Backend & Base de Datos: Supabase (PostgreSQL).

Autenticación: Supabase Auth.

Despliegue: Netlify.

Funcionalidades Principales

Módulo Cliente (Tienda):

Visualización de catálogo de motos con imágenes estandarizadas.

Sistema de routing dinámico para ver detalles técnicos de cada modelo.

Proceso de reserva (Separar moto) con captura de datos del cliente.

Validación de stock en tiempo real antes de permitir la compra.

Módulo Administrativo (Panel):

Acceso restringido mediante sistema de Login seguro.

Dashboard de gestión con pestañas para "Ventas" e "Inventario".

Historial de ventas con información de contacto del cliente.

Formulario para registrar ventas manuales (físicas) que descuentan stock.

Herramienta para agregar nuevos modelos de motos al catálogo.

Ingeniería de Datos (Backend):

Triggers SQL: Implementación de disparador automático (trigger_restar_stock) que descuenta la cantidad disponible en la tabla motos inmediatamente después de una inserción en la tabla ventas.

Row Level Security (RLS): Políticas de seguridad estrictas donde solo el administrador puede modificar datos, mientras que el público tiene acceso de solo lectura al catálogo.

Configuración del Proyecto (Local)

Para correr este proyecto localmente:

Clonar el repositorio.

Instalar dependencias: npm install

Configurar variables de entorno en un archivo .env:

VITE_SUPABASE_URL: https://eshcdojjlfulqchtehip.supabase.co

VITE_SUPABASE_ANON_KEY: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVzaGNkb2pqbGZ1bHFjaHRlaGlwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQzODIxMDMsImV4cCI6MjA3OTk1ODEwM30.yAv1d5MgtuflDquzmCmfeWA3iDfbLHplvhwo97BIKNA

Ejecutar el servidor de desarrollo: npm run dev