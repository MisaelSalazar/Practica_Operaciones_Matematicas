import Header from "../../components/Header/Header";
import MathCard from "../../components/MathCard/MathCard";

function Home() {
    return (
        <>
            <Header></Header>
            <main className="demo-stage">
                <MathCard valor1={2} valor2={6} operacion="suma"></MathCard>
            </main>
        </>
    );
}
export default Home;