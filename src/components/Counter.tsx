import React, { Component } from 'react'; // importer React et Component depuis la librairie 'react'

interface CounterState { // définition de l'interface décrivant la forme de l'état
     count: number; // propriété 'count' de type number
}

class Counter extends Component<{}, CounterState> { // composant Counter sans props et avec l'état CounterState
     state: CounterState = { // initialisation de la propriété d'état du composant
          count: 0 // valeur initiale du compteur à 0
     }; // fin de l'initialisation de l'état

     increment = () => { // méthode fléchée pour incrémenter le compteur (évite les problèmes de this)
          this.setState({ count: this.state.count + 1 }); // met à jour l'état en ajoutant 1 à count
     }; // fin de la méthode increment

     render() { // méthode render qui retourne le JSX à afficher
          return (
               <div> {/* conteneur principal du composant */}
                    {/* ligne affichant la valeur actuelle du compteur */}
                    <p>Count: {this.state.count}</p>
                    {/* bouton qui appelle la méthode increment au clic */}
                    <button onClick={this.increment}>Increment</button>
               </div> // fin du conteneur principal
          ); // fin du return
     } // fin de render
} // fin de la classe Counter

export default Counter; // export par défaut du composant Counter