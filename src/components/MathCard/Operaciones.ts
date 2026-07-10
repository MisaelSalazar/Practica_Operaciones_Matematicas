export const Operaciones = (valor1: number, valor2: number, operacion: string) => {
    if (operacion === "suma") {
        return valor1 + valor2;
    }
    if (operacion === "resta") {
        return valor1 - valor2;
    }
    if (operacion === "multiplicacion") {
        return valor1 * valor2;
    }
    if (operacion === "division") {
        return valor1 / valor2;
    } else {
        return "Error operacion no reconocida";
    }
}
