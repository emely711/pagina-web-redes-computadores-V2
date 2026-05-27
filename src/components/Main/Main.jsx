import laptoImg from "../../assets/lapto.png";
import './Main.css'; 

const Main = () => {
  return (
    <main>
      <section id="intro">
        <div className="intro-texto">
          <h2>Aprende redes de<br/>computadoras</h2>
          <p>
            Explora todos los temas, paso a paso, con recursos interactivos y personalizados.<br/><br/>
            Ya sea tu primera vez o estas reforzando conocimientos, aquí encontrarás todo lo que necesitas para dominar la asignatura.
          </p>
          <button className="btn-ver-temario">VER TEMARIO</button>
        </div>
        
        <div className="intro-imagen">
          <img src={laptoImg} alt="Laptop Ilustrativa" />
        </div>
      </section>
    </main>
  );
};

export default Main;