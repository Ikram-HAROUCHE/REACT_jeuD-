import React from "react";

class Dice extends React.Component {

  render() {

    return (
      <div className="dice-container">

        <img
          id="imageDe"
          src={`/images/${this.props.face}`}
          alt="Dé"
        />

      </div>
    );
  }
}

class DiceGame extends React.Component {

  componentDidMount() {

    for (let i = 1; i <= 6; i++) {

      let image = new Image();

      image.src = `/images/de${i}.png`;
    }
  }


  jouer() {

    let choix = document.getElementById("choix").value;


    let resultat = Math.floor(Math.random() * 6) + 1;


    document.getElementById("imageDe").src =
      `/images/de${resultat}.png`;


    document.getElementById("face").innerText =
      resultat;


    let compteur =
      Number(document.getElementById("compteur").innerText);


    compteur = compteur + 1;


    if (resultat == choix) {

      document.getElementById("victory").style.display =
        "flex";


      document.getElementById("victoryMessage").innerText =
        "Bravo ! Tu as trouvé la face " +
        choix +
        " en " +
        compteur +
        " essai(s) !";


      document.getElementById("compteur").innerText = 0;

    } else {

      document.getElementById("compteur").innerText =
        compteur;


      document.getElementById("message").innerText =
        "❌ La face obtenue est " +
        resultat +
        ". Essaie encore !";
    }
  }


  fermerVictoire() {

    document.getElementById("victory").style.display =
      "none";

    document.getElementById("message").innerText =
      "Tu peux recommencer !";
  }


  render() {

    return (
      <div className="game">

        <h1>🎲 Jeu de dé</h1>


        <p className="subtitle"> Choisis la face que tu recherches </p>

        <select id="choix">

          <option value="1"> Face 1 </option>
          <option value="2"> Face 2 </option>
          <option value="3"> Face 3 </option>
          <option value="4"> Face 4 </option>
          <option value="5"> Face 5 </option>
          <option value="6"> Face 6 </option>

        </select>


        <Dice face="images.jfif" />



        <div className="result">

          Face obtenue :

          <strong id="face">
            -
          </strong>

        </div>



        <div className="counter-box">

          <span>
            Nombre d'essais :
          </span>

          <strong id="compteur">
            0
          </strong>

        </div>



        <button
          className="play-button"
          onClick={() => this.jouer()}
        >
          🎲 Jouer
        </button>



        <div id="message">

          Choisis une face et commence à jouer !

        </div>


        <div
          id="victory"
          className="victory-overlay"
        >

          <div className="victory-box">

            <div className="victory-icon">
              🎉
            </div>

            <h2>
              Bravo !
            </h2>

            <p id="victoryMessage">
              Tu as trouvé la bonne face !
            </p>

            <button
              className="close-button"
              onClick={() => this.fermerVictoire()}
            >
              Continuer
            </button>

          </div>

        </div>

      </div>
    );
  }
}


export default DiceGame;
