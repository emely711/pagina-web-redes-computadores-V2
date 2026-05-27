import './Temario.css';


import routerImg from '../../assets/router.png';
import direccionamientoIpImg from '../../assets/direccionamiento ip.png';
import protocolosImg from '../../assets/protocolos.png';
import ipImg from '../../assets/ip.png';
import enrutamientoDinamicoImg from '../../assets/enrutamiento dinamico.png';
import aplicacionImg from '../../assets/aplicacion.png.png';
import topologiaImg from '../../assets/topologia.png';
import arpImg from '../../assets/arp.png';
import cableadoImg from '../../assets/cableado.png';

const Temario = () => {
  return (
    <section id="temario">
      <h2>Temario del semestre</h2>
      <p className="subtitulo">Conoce los temas que aprenderás durante el semestre</p>
      
      {/* Contenedor de las 9 tarjetas */}
      <div className="contenedor-temario">
        
        <div className="tema">
          <img src={routerImg} alt="Conceptos Básicos de Redes" />
          <div className="tema-texto">
            <h3>Conceptos Básicos de Redes</h3>
            <p>Introducción a los principios fundamentales de la comunicación de datos.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={direccionamientoIpImg} alt="Direccionamiento IPV4" />
          <div className="tema-texto">
            <h3>Direccionamiento IPV4</h3>
            <p>Estructura, clases y segmentación de redes mediante subredes.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={protocolosImg} alt="Protocolos IP, ICMP, TCP y UDP" />
          <div className="tema-texto">
            <h3>Protocolos IP, ICMP, TCP y UDP</h3>
            <p>Análisis de los mecanismos de transporte y control de flujo de datos.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={ipImg} alt="Modelo OSI" />
          <div className="tema-texto">
            <h3>Modelo OSI</h3>
            <p>Estudio de las 7 capas y su funcionamiento en la transmisión de datos.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={enrutamientoDinamicoImg} alt="Enrutamiento Dinámico" />
          <div className="tema-texto">
            <h3>Enrutamiento Dinámico</h3>
            <p>Protocolos, métricas y toma de decisiones en el envío de paquetes.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={aplicacionImg} alt="Capa Aplicación" />
          <div className="tema-texto">
            <h3>Capa Aplicación</h3>
            <p>Interfaz entre el usuario y la red: HTTP, DNS, DHCP y servicios finales.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={topologiaImg} alt="Topologías y Medios TX" />
          <div className="tema-texto">
            <h3>Topologías y Medios TX</h3>
            <p>Configuración física, lógica y medios de transmisión cableados e inalámbricos.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={arpImg} alt="Protocolo ARP, RARP" />
          <div className="tema-texto">
            <h3>Protocolo ARP, RARP</h3>
            <p>Resolución de direcciones MAC a partir de direcciones IP conocidas.</p>
          </div>
        </div>
        
        <div className="tema">
          <img src={cableadoImg} alt="Cableado Estructurado" />
          <div className="tema-texto">
            <h3>Cableado Estructurado</h3>
            <p>Normativas, estándares y componentes físicos para la conectividad LAN.</p>
          </div>
        </div>

      </div>

      <section className="top-cards">
        {/* Card 1 */}
        <div className="card">
          <div className="card__content">
            <h3>¿Listo para aprender con nosotros?</h3>
            <p className="card-text">Solicitar Demo</p>
            <button className="btn-orange">DEMO</button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="card">
          <div className="card__content">
            <h3>Foro y preguntas frecuentes</h3>
            <p className="card-text">Resuelve tus dudas y comparte con la comunidad.</p>
            <button className="btn-orange">PREGUNTAR</button>
          </div>
          <div className="card__image"></div>
        </div>
      </section>
    </section>
  );
};

export default Temario;