// ───── Datos de la boda: cambie aquí lo que necesite ─────
const BODA = {
  novia: 'Carla',
  novio: 'Javier',
  lugar: 'Condominio Urubó Village',
  salon: 'Área social, módulo 5',
  whatsapp: '59177630905', // 591 = Bolivia
  mensaje: '¡Hola! Confirmo mi asistencia a la boda de Carla y Javier, el 2 de enero de 2027. 💐',
}

const enlaceWhatsApp = `https://wa.me/${BODA.whatsapp}?text=${encodeURIComponent(BODA.mensaje)}`
const enlaceMapa = 'https://maps.app.goo.gl/JUi81uG2BMi2z55S7?g_st=iw'

export default function App() {
  return (
    <main className="hoja">
      <img className="portada" src="./portada.jpeg" alt="Novios bajo un árbol, acompañados de cuatro perros" />

      <header>
        <h1>Nuestra boda</h1>
        <p className="nombres">
          {BODA.novia} <span>&amp;</span> {BODA.novio}
        </p>
        <p className="invitado">Estás invitado</p>
        <p className="frase">Te esperamos para celebrar juntos nuestra unión.</p>
      </header>

      <section className="fecha" aria-label="Sábado 2 de enero de 2027">
        <span>Sábado</span>
        <strong>2</strong>
        <span>Enero</span>
      </section>
      <p className="anio">2027</p>

      <section className="lugar">
        <p className="hora">Hora: 17:00 pm</p>
        <h2>{BODA.lugar}</h2>
        <p>{BODA.salon}</p>
        <a className="boton" href={enlaceMapa} target="_blank" rel="noreferrer">
          Ver ubicación
        </a>
      </section>

      <section className="confirmar">

        <h2>Confirme su asistencia</h2>
        <div className="franja">
          <a className="circulo" href={enlaceWhatsApp} target="_blank" rel="noreferrer">
            Confirma
            <br />
            aquí
          </a>
        </div>
      </section>

      <footer>
        <img className="rama rama-abajo" src="./eucalipto.jpg" alt="" />
        <img className="rama rama-abajo-izq" src="./eucalipto.jpg" alt="" />
        ¡Nos vemos pronto!
      </footer>
    </main>
  )
}
