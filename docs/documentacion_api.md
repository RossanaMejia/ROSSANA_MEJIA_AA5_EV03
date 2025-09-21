# Documentación API – Evidencia GA7-220501096-AA5-EV03

## Endpoints Usuarios

### POST /users/register
Registra un nuevo usuario.
Body:
{
  "username": "prueba",
  "password": "1234"
}

### POST /users/login
Inicia sesión.
Body:
{
  "username": "prueba",
  "password": "1234"
}

## Endpoints Tareas

### POST /tasks
Crea una nueva tarea.
Body:
{
  "title": "Estudiar",
  "description": "Repasar APIs"
}

### GET /tasks
Lista todas las tareas.

### PUT /tasks/:id
Actualiza una tarea existente.
Body:
{
  "done": true
}

### DELETE /tasks/:id
Elimina una tarea.
