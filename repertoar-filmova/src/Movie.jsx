import React from "react";

const Movie = (props) => {
    return (
        <div className="movie">
            <div className="poster-section">
                <img alt="poster" src={props.poster}></img>
                <div className="buttons">
                <button onClick = {() => props.onVote(props.title, "Like")}>Like</button>
                <button onClick = {() => props.onVote(props.title, "Dislike")}>Dislike</button>
                </div>  
            </div>
        <div className="movie-info">
            <p>
                {props.title}
                {!props.hall ? " - Film još uvijek nije u ponudi" : ` - Sala: ${props.hall}`} - 
                Cijena: {props.price ? `${props.price}` : 300} RSD
            </p>
        </div>
    </div>
    )
}

export default Movie;