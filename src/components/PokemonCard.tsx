interface pokemonProps {
  props: {
    name: string;
    imgSrc?: string;
  };
}

function PokemonCard({ props }: pokemonProps) {
  return (
    <figure>
      {props.imgSrc !== undefined ? <img src={props.imgSrc} /> : <p>???</p>}
      <figcaption>{props?.name}</figcaption>
    </figure>
  );
}

export default PokemonCard;
