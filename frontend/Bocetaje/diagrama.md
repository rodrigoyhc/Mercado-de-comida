flowchart TD
    %% Nodo inicial
    Start([Usuario entra a la App]) --> Home[Página: Inicio / Homepage]

    %% Navegación pública (Sin sesión obligatoria)
    Home --> Listado[Página: Listado de Puestos<br/>Filtros: Zona y Tipo]
    Home --> Quienes[Página: Quiénes Somos]
    Home --> Login[Página: Login / Registro]
    Home --> NotFound[Página: 404 Not Found]

    %% Estados del Listado
    Listado --> EstadoListado{Estado de vista}
    EstadoListado -- Cargando --> UILoading[UI: Spinner / Skeleton]
    EstadoListado -- Sin resultados --> UIEmpty[UI: Mensaje vacío]
    EstadoListado -- Con datos --> Cards[Tarjetas de Puestos]

    %% Vista de Detalle
    Cards -- Clic en puesto --> Detalle[Página: Detalle del Puesto<br/>Platillo emblemático y ubicación]

    %% Verificación de sesión para Alta
    Home -- Clic en 'Registrar Puesto' --> CheckAuth{¿Tiene sesión / JWT?}
    Detalle -- Clic en 'Registrar Puesto' --> CheckAuth
    CheckAuth -- No --> Login
    Login -- Login exitoso --> Alta[Página: Alta / Registrar Puesto]
    CheckAuth -- Sí --> Alta

    %% Flujo del Formulario de Alta
    Alta --> ValidarForm{¿Formulario válido?}
    ValidarForm -- No --> ErrorForm[UI: Mostrar errores en campos]
    ErrorForm --> Alta
    ValidarForm -- Sí --> Redirigir[Redirección automática]
    Redirigir --> Detalle

    %% Permisos por Rol en Listado / Detalle
    Detalle --> CheckRol{¿Rol del usuario?}
    Cards --> CheckRol
    CheckRol -- Visitante / User --> VistaNormal[UI: Ocultar botón Eliminar]
    CheckRol -- Admin --> VistaAdmin[UI: Mostrar botón Eliminar / Editar]
    VistaAdmin -- Clic en Eliminar --> Confirmar{¿Confirmar acción?}
    Confirmar -- Sí --> Listado