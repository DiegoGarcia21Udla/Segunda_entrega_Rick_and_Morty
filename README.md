# Rick and Morty API - React

Aplicación web desarrollada en React consumiendo la API pública de Rick and Morty.

## Descripción

Este proyecto permite visualizar personajes de la serie Rick and Morty utilizando una API REST pública.

La aplicación permite consultar personajes, buscar por nombre, filtrar por especie y navegar entre páginas.

## Tecnologías utilizadas

- React JS
- Vite
- JavaScript
- CSS3
- React Router DOM
- Fetch API

## Funcionalidades

- Página de inicio.
- Visualización de personajes en tarjetas.
- Búsqueda de personajes por nombre.
- Filtro por especie:
  - Todos
  - Human
  - Alien
  - Robot
- Paginación de personajes.
- Modal al hacer clic sobre la imagen del personaje.
- Página de error 404.
- Diseño responsive para computador, tablet y celular.

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar a la carpeta del proyecto:

```bash
cd NOMBRE_DEL_PROYECTO
```

Instalar dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

Abrir en el navegador la URL que muestra la terminal, por ejemplo:

```bash
http://localhost:5173/
```

## API utilizada

Rick and Morty API:

https://rickandmortyapi.com/

## Estructura general del proyecto

```txt
src
│
├── Components
│   ├── Header
│   ├── Nav
│   └── Footer
│
├── Pages
│   ├── Home
│   ├── Characters
│   ├── Species
│   └── Error
│
├── App.jsx
├── App.css
└── main.jsx
```

## Autor

Proyecto desarrollado por:

- Diego Alejandro Garcia Correa
- Ingeniería de Sistemas- Universidad de la Amazonia