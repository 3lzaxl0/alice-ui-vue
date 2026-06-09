# Componentes Deprecados de Alice UI

Este archivo registra los componentes que han sido marcados como deprecados (obsoletos) debido a redundancia, problemas en su compilación/diseño o sustitución por mejores prácticas dentro de la librería.

---

## 🗑️ Lista de Componentes Deprecados

### 1. `AliceView`
- **Motivo**: Redundancia extrema con `AliceFlex` (usando `direction="col"`). 
- **Problemas**: Forzaba su propio sistema de `padding` y `scrollable` por defecto, lo que generaba scrollbars dobles anidados e indeseados dentro de layouts complejos o portales de documentación.
- **Alternativa**: Usar `AliceFlex` con `direction="col"` o divs semánticos directamente junto con `<AliceLoading>` inline si se requiere un estado de carga localizado.

---

*Nota: Evite importar o utilizar estos componentes en nuevos desarrollos. Se mantendrán temporalmente para no romper código legado, pero serán eliminados en futuras versiones mayores.*
