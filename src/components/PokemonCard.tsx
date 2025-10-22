interface pokemonProps {
  props: {
    name: string;
    imgSrc?: string;
  };
}

function PokemonCard({ props }: pokemonProps) {
  return (
    <figure>
      <img src={props.imgSrc} />
      <figcaption>{props.name}</figcaption>
    </figure>
  );
}

export default PokemonCard;
