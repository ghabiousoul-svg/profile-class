import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);

    // État initial
    this.state = {
      Personne: {
        fullName: "Lionel Messi",
        bio: "Footballeur professionnel argentin",
        imgSrc: "https://i.imgur.com/1bX5QH6.jpg",
        profession: "Joueur de football"
      },
      show: false,
      timeElapsed: 0
    };
  }

  // Cycle de vie : après le montage du composant
  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState({
        timeElapsed: this.state.timeElapsed + 1
      });
    }, 1000);
  }

  // Nettoyage (bonne pratique)
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  // Fonction pour basculer show
  toggleShow = () => {
    this.setState({
      show: !this.state.show
    });
  };

  render() {
    const { Personne, show, timeElapsed } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <h1>Profil Personne 👤</h1>

        {/* Bouton */}
        <button onClick={this.toggleShow}>
          {show ? "Cacher le profil" : "Afficher le profil"}
        </button>

        {/* Affichage conditionnel */}
        {show && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={Personne.imgSrc}
              alt="profil"
              style={{ width: "200px", borderRadius: "10px" }}
            />
            <h2>{Personne.fullName}</h2>
            <p><strong>Bio :</strong> {Personne.bio}</p>
            <p><strong>Profession :</strong> {Personne.profession}</p>
          </div>
        )}

        {/* Temps écoulé */}
        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          Temps écoulé depuis le montage : {timeElapsed} secondes
        </p>
      </div>
    );
  }
}

export default App;
