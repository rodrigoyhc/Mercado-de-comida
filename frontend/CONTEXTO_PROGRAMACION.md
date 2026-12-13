# Contexto de Programación y Arquitectura Frontend

> Documento de referencia técnica basado en `informacion.txt`. Define **cómo estructurar y programar** la lógica del proyecto (componentes, estado, hooks, efectos y rendimiento). **No define diseño visual ni estilos.**

---

## 1. Principios de Renderizado y JSX

- **Renderizado condicional limpio**:
  - **Retorno temprano (guard clauses)** al inicio del componente para `cargando`, `error` o estados vacíos.
  - **Operador ternario** para bifurcaciones binarias (`A ? <X /> : <Y />`).
  - **AND lógico (`&&`)** para elementos opcionales.
  - **Switch / mapa de estados** cuando haya más de 2 vistas posibles (evitar ternarios anidados).
- **DOM real sobre CSS oculto**: desmontar nodos condicionales (ej. modales o formularios) en lugar de ocultarlos con CSS cuando su estado deba reiniciarse.
- **Accesibilidad en modales/overlays**: gestionar foco al abrir y restaurarlo al cerrar.
- **Evitar lógica pesada en JSX**: calcular transformaciones o condiciones en variables/funciones antes del `return`.

---

## 2. Listas, Keys e Inmutabilidad

- **Keys estables**: usar siempre IDs únicos del backend (o IDs estables en cliente). **Nunca usar el índice del `.map()`** en listas dinámicas que puedan reordenarse, filtrarse o editarse.
- **Actualizaciones inmutables**: usar `map`, `filter`, `slice` o spread (`...`) al actualizar arrays/objetos en estado; nunca mutar el estado directamente.
- **Estado derivado**: no guardar en estado valores que puedan calcularse a partir de otros estados/props (ej. listas filtradas o totales); calcularlos en render o con `useMemo` si son costosos.
- **Listas muy grandes**: considerar virtualización (`react-window` / `react-virtualized`) solo si hay problemas reales de rendimiento.

---

## 3. Efectos Secundarios (`useEffect`) y Refs (`useRef`)

- **Dependencias explícitas**: incluir en el array de dependencias todo estado, prop o función usada dentro de `useEffect`:
  - `[]`: solo al montar + cleanup al desmontar.
  - `[a, b]`: al cambiar `a` o `b` + cleanup previo.
- **Peticiones `fetch` cancelables**: usar `AbortController` y retornar `() => controller.abort()` en el cleanup para evitar actualizar estado en componentes desmontados.
- **Separación de responsabilidades**: dividir efectos independientes en múltiples `useEffect` pequeños.
- **`useRef`**:
  - Acceso imperativo al DOM (ej. `.focus()`).
  - Valores mutables que persisten entre renders sin provocar re-render (IDs de `setInterval`/`setTimeout`, valores previos). No usar refs para reemplazar estado visible en UI.

---

## 4. Hooks Personalizados Reutilizables

Encapsular lógica repetida en `src/hooks/` con funciones `use*` enfocadas en una sola responsabilidad:

- **`useFetch(url, options)`**: centraliza `data`, `loading`, `error` y cancelación con `AbortController`.
- **`useLocalStorage(key, initial)`**: sincroniza estado persistente con `localStorage` manejando errores de parseo/cuota.
- Reglas: retornar datos/setters/helpers (no JSX), documentar cleanup y no ejecutar efectos fuera de `useEffect`.

---

## 5. Arquitectura de Estado

Aplicar la escala de complejidad de menor a mayor:

1. **Estado local (`useState`)**: por defecto, mantener el estado de UI lo más cerca posible de donde se usa.
2. **Elevar estado (Lifting State Up)**: cuando dos o más componentes hermanos comparten un dato (ej. filtro + lista), mover el estado al ancestro común más cercano.
3. **Context API (`createContext` + `useContext`)**: usar solo para datos transversales/globales (tema, usuario autenticado, sesión) para evitar *prop drilling*.
   - **Separar contextos por dominio** (ej. `AuthContext`, `TemaContext`) en lugar de un único contexto gigante.
   - **Estabilizar el `value` del Provider**: envolver el objeto `value` con `useMemo` y los callbacks con `useCallback` para no re-renderizar a todos los consumidores en cada render.
4. **`useReducer` (+ Context cuando sea global)**: usar cuando las transiciones de estado sean complejas o involucren múltiples acciones (`switch` por `action.type`). Al ser funciones puras, los reducers deben poder probarse unitariamente.
5. **Sin librerías globales prematuras**: no agregar Redux/Zustand/Jotai salvo que la frecuencia de actualizaciones o complejidad del estado realmente lo exija tras medir.

---

## 6. Rendimiento y Memoización

- **Medir antes de optimizar**: usar el Profiler de React/Preact DevTools antes de agregar memoización.
- **`React.memo` + `useCallback`**: usar `useCallback` para estabilizar funciones pasadas como props a hijos pesados envueltos en `React.memo`.
- **`useMemo`**: reservar para cálculos realmente costosos. No memoizar componentes triviales ni valores cuyos deps cambian en cada render.

---

## 7. Estructura Sugerida de Carpetas (`src/`)

```text
src/
├── components/   # Componentes reutilizables y de UI pura (props hacia abajo, callbacks hacia arriba)
├── pages/        # Vistas / pantallas principales
├── context/      # Providers separados por dominio (Auth, Tema, etc.)
├── hooks/        # Hooks personalizados (useFetch, useLocalStorage, etc.)
├── reducers/     # Funciones reductoras puras (si aplica lógica compleja)
└── main.jsx      # Punto de entrada y Providers raíz
```

---

## 8. Lista de Anti-patrones a Evitar

1. Sobre-globalizar estado local de UI en Context.
2. Pasar objetos literales sin `useMemo` en `Context.Provider value={{ ... }}`.
3. Cadenas largas de *prop drilling* sin elevar estado o usar Context.
4. Duplicar datos derivados dentro de `useState`.
5. Mutar arrays u objetos de estado directamente.
6. Usar índices de array como `key` en listas dinámicas.
7. Instalar librerías de estado global sin necesidad real.
8. Duplicar responsabilidades entre múltiples stores superpuestos.
9. Omitir pruebas unitarias en reducers o lógica pura de estado.
10. Optimizar con `useMemo`/`useCallback` a ciegas sin perfilar primero.
