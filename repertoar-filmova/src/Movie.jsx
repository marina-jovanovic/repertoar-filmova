import React, { useState } from "react";

const Movie = (props) => {
    const [likes, setLikes] = useState(0);
    const [dislikes, setDislikes] = useState(0);
    return (
        <div className="movie">
            <div className="poster-section">
                <img alt="poster" src={props.poster}></img>
                <div className="buttons">
                <button onClick = {() => setLikes(likes + 1)}>Like</button>
                <button onClick = {() => setDislikes(dislikes + 1)}>Dislike</button>
                </div>  
            </div>
        <div className="movie-info">
            <p className="title">{props.title}</p>

            <p className="vote-count">
                Likes: {likes} | Dislikes: {dislikes}
            </p>
                

            <p className="details">
                {!props.hall ? "Film još uvijek nije u ponudi" : `Sala: ${props.hall}`} - 
                Cijena: {props.price || 300} RSD
            </p>
        </div>
    </div>
    )
}

export default Movie;