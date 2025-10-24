interface Pokemon {
    name: string;
    imgSrc?: string;
}

interface NavBarProps {
    setPokemonName: (name: string) => void;
    pokemonList: Pokemon[];
}

function NavBar({ setPokemonName, pokemonList }: NavBarProps) {
    const button = pokemonList.map((toto) => { 
      return (
        <button
            key={toto.name} 
            onClick={() =>{
              setPokemonName(toto.name)
              toto.name === "pikachu" && window.alert('PIKAAAAAAAA')
            }}
          >
            {toto.name}
          </button>
      );
    })
    return ( 
        <nav>{button}</nav>
    )
}
export default NavBar;