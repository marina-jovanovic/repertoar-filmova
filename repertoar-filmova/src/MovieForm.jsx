import React, { useEffect } from "react";
import { useForm } from "react-hook-form";

const MovieForm = ({ onMovieAdded, editingMovie, onMovieUpdated }) => {
    const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm();

    useEffect(() => {
        if (editingMovie) {
            setValue("title", editingMovie.title);
            setValue("hall", editingMovie.hall);
            setValue("price", editingMovie.price);
            setValue("poster", editingMovie.poster);
        }
    }, [editingMovie, setValue]);

    const onSubmit = (data) => {
        if (editingMovie) {
            onMovieUpdated({ ...data, id: editingMovie.id });
        }  else {
                onMovieAdded({ ...data, id: Date.now() });
        }
        reset();
    };

    return (
        <div className="movie-form">
            <h3>{editingMovie ? "Izmijeni film" : "Dodaj novi film"}</h3>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="form-group">
                    <input {...register("title", { required: "Naslov je obavezan" })} placeholder="Naslov filma" />
                    {errors.title && <span className="error-message">{errors.title.message}</span>}
                </div>

                <div className="form-group">
                    <input type="number" {...register("hall", { required: "Sala je obavezna", min: { value: 1, message: "Sale su od 1 do 12."},
                    max: {value: 12, message: "Sale su od 1 do 12."}})} placeholder="Sala (1-12)" />
                    {errors.hall && <span className="error-message">{errors.hall.message}</span>}
                    </div>

                <div className="form-group">
                    <input type="number" {...register("price", { required: "Cijena je obavezna" })} placeholder="Cijena (RSD)" />
                    {errors.price && <span className="error-message">{errors.price.message}</span>}
                </div>

                <div className="form-group">
                    <input {...register("poster", ) } placeholder="URL postera" />
                </div>

                <button type="submit">{editingMovie ? "Sacuvaj izmjene" : "Kreiraj film" }</button>

            </form>
        </div>
    );
};

export default MovieForm;