import React from "react";
import clapperboard from "./clapper-board.png";

const Movie = (props) => {
    return (
        <div className="movie">
            <img alt="clapperboard" src={clapperboard}></img>
            <p>
                {props.title} - Sala: {props.hall} - Cijena: {props.price}RSD
            </p>
        </div>
    )
}

export default Movie;