import { Operaciones } from "./Operaciones"

interface props {
    valor1: number,
    valor2: number,
    operacion: string
}

const MathCard: React.FC<props> = ({ valor1, valor2, operacion }) => {

    const resultado = Operaciones(valor1, valor2, operacion)
    return (
        <>
            <div className="card-row">
                <div className="math-card">
                    <span className="math-card__operator">La {operacion} de:</span>
                    <div className="math-card__operation">
                        <span>{valor1}</span>
                        <span className="math-card__operator">y</span>
                        <span>{valor2}</span>
                    </div>
                    <div className="math-card__divider"></div>
                    <div className="math-card__result">
                        <span className="math-card__result-label">Da como resultado</span>
                        <span className="math-card__result-value">{resultado}</span>
                    </div>
                </div>
            </div>
        </>
    );
}
export default MathCard;