import compañerismoImg from '../../assets/compañerismo.png';
import './About.css';

const About = () => {
  return (
    <section id="quienes-somos">
      <div className="contenedor-quienes">
        <div className="texto-quienes">
          <h2>¿Quiénes somos?</h2>
          <p>Somos una plataforma educativa que permite a los estudiantes consultar el temario completo de sus materias de forma clara y organizada, facilitando su aprendizaje y preparación académica.</p>
          <p>Buscamos brindar una experiencia sencilla e intuitiva, donde el estudiante pueda explorar contenidos, reforzar conocimientos y avanzar a su propio ritmo.</p>
        </div>
        <div className="imagen-quienes">
          <img src={compañerismoImg} alt="compañerismo" />
        </div>
      </div>
    </section>
  );
};

export default About;