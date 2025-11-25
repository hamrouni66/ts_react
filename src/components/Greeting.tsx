import React from 'react'; // importer React depuis la librairie 'react'

interface GreetingProps { // interface définissant les propriétés attendues par le composant
	name: string; // prop 'name' de type string
}

const Greeting: React.FC<GreetingProps> = ({ name }) => { // composant fonctionnel typé qui reçoit 'name' en props
	return ( // retourne le JSX
		<div> {/* conteneur principal de la salutation */}
			{/* Affiche le texte 'Hello,' suivi de la valeur de la prop name */}
			Hello, {name}!
		</div>
	); // fin du return
}; // fin du composant Greeting

export default Greeting; // export par défaut du composant