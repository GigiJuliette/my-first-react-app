interface Pokemon {
    name: string;
    imgSrc?: string;
}

interface NavBarProps {
    setPokemonName: (name: string) => void;
    pokemonList: Pokemon[];
}

function NavBar({setPokemonName,pokemonList}: NavBarProps ){

    const handlePokemonName = (name) => {
        setPokemonName(name);
    }
    
   return (
    <>
        <nav>
            {pokemonList.map((toto) => (
                <button type="button" key={toto.name} onClick={() => handlePokemonName(toto.name)} >{toto.name}</button>
            ))}
        </nav >
    </>
    );
}

export default NavBar;