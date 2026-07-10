# Práctica - Props y separación de lógica en React

## Objetivo

En esta práctica aprenderás a:

- Crear componentes reutilizables.
- Recibir información mediante **Props**.
- Utilizar TypeScript para tipar las propiedades de un componente.
- Separar la lógica de la interfaz gráfica.
- Comprender la importancia de organizar el código desde el inicio.

> **Nota:** Esta práctica **no utiliza `useState`**. El objetivo es comprender cómo un componente recibe información y la utiliza para generar una interfaz.

---

# ¿Qué son los Props?

Los **Props (Properties)** son la forma en la que un componente recibe información desde su componente padre.

Por ejemplo:

```tsx
<MathCard numero1={10} numero2={20} operacion="suma" />
```

El componente `MathCard` recibe esos valores y puede utilizarlos para realizar operaciones o mostrarlos en pantalla.

---

# ¿Por qué no escribir toda la lógica dentro del JSX?

Aunque React permite hacer operaciones directamente dentro del TSX:

```tsx
<div>{numero1 + numero2}</div>
```

En proyectos pequeños esto funciona correctamente.

Sin embargo, conforme una aplicación crece, es común que las operaciones sean mucho más complejas.

Por ejemplo:

```tsx
<div>
    {numero1 + numero2 * descuento - impuestos + calcularTotal()}
</div>
```

Este tipo de código es difícil de leer y mantener.

---

# Separando responsabilidades

En esta práctica la lógica se mueve a un archivo independiente.

```
components/
└── MathCard/
    ├── MathCard.tsx
    └── Operaciones.ts
```

### Operaciones.ts

Aquí vive la lógica.

```ts
export const Operaciones = (valor1: number, valor2: number, operacion: string) => {
    return a + b;
}
```

### MathCard.tsx

Aquí únicamente se muestra la información.

```tsx
import { Operaciones } from "./Operaciones";

const resultado = suma(numero1, numero2, operacion);

return (
    <div>Resultado: {resultado}</div>
);
```

De esta forma cada archivo tiene una responsabilidad específica.

---

# Ventajas de separar la lógica

✔ Código más limpio.

✔ Componentes más fáciles de leer.

✔ Funciones reutilizables.

✔ Mayor facilidad para encontrar errores.

✔ Mejor organización cuando el proyecto crece.

---

# Estructura del proyecto

```
src/
│
├── components/
│   ├── Header/
│   │   └── Header.tsx
│   │
│   └── MathCard/
│       ├── MathCard.tsx
│       └── Operaciones.ts
│
├── pages/
│   └── Home.tsx
│
└── App.tsx
```

---

# Concepto importante

En React es recomendable que un componente tenga una responsabilidad clara.

En este ejemplo:

- `MathCard.tsx` se encarga de mostrar la interfaz.
- `Operaciones.ts` se encarga de realizar los cálculos.

Esta separación hace que el código sea más fácil de mantener y reutilizar.

---

# Resultado esperado

Al finalizar esta práctica deberías ser capaz de:

- Crear componentes que reciban Props.
- Tipar correctamente los Props usando TypeScript.
- Importar funciones desde otros archivos.
- Mantener separadas la lógica y la presentación.
- Comprender la importancia de escribir código organizado desde las primeras etapas de un proyecto.

---

## Próxima práctica

En la siguiente práctica los componentes dejarán de mostrar únicamente información recibida por Props y aprenderán a **guardar y modificar su propio estado** utilizando el Hook **`useState`**.