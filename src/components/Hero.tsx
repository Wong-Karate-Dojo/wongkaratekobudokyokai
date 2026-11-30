import "../styles/hero.css"
import kanji from "../assets/images/kanji_branco_transparente.png"
//import kanji_1 from "../assets/images/wong.png"

export default function Hero(){

  return(

    <section className="hero">

      <div className="hero-content">

        

        {/* <span className="hero-label">
          
        </span> */}

        {/* <h1 className="hero-name">
          
        </h1> */}

        
        <img
          src={kanji}
          alt="Símbolo do Karate-Do"
          className="hero-kanji"
        />
        {/* <img
          src={kanji_1}
          alt="Símbolo do Karate-Do"
          className="hero-kanji"
        /> */}
        <p className="hero-credentials">
        SENSEI ROGÉRIO WONG  • 8º Dan Karate-Do <br/> Discípulo de Yoshihide Shinzato
        </p>

        <a href="#contato" className="seminar-btn">
          CONTATO E CONVITES
        </a>

        

      </div>

    </section>

  )

}