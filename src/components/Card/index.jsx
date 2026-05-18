import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavorites } from '../../store/slices/favorite'; 
import { HeartFill, Heart } from 'react-bootstrap-icons'; 
import { FaStar } from "react-icons/fa";

const MovieCard = ({ movie }) => {
    const dispatch = useDispatch();
    const imageBaseURL = "https://image.tmdb.org/t/p/w500";
    const favorites = useSelector((state) => state.favorites.items);
    const isFavorite = favorites.some((item) => item.id === movie.id);

    const handleFavoriteClick = (e) => {
        e.preventDefault(); 
        dispatch(addToFavorites(movie));
    };

    return (
        <Card className="h-100 shadow-sm border-0 position-relative">
            <div 
                className="position-absolute top-0 end-0 p-2" 
                style={{ cursor: 'pointer', zIndex: 10 }}
                onClick={handleFavoriteClick}
            >
                {isFavorite ? (
                    <HeartFill color="red" size={25} />
                ) : (
                    <Heart color="white" size={25} style={{ filter: 'drop-shadow(0px 0px 2px rgba(0,0,0,0.8))' }} />
                )}
            </div>

            <Card.Img 
                variant="top" 
                src={movie.poster_path ? `${imageBaseURL}${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Image'} 
                alt={movie.title} 
            />
            
            <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-6 fw-bold text-truncate">
                    {movie.title}
                </Card.Title>
                <Card.Text className="text-muted small">
                    Rating:<FaStar style={{color:"gold"}} /> {movie.vote_average?.toFixed(1)}
                </Card.Text>
                <Link to={`/movie/${movie.id}`} className="btn btn-primary btn-sm mt-auto">
                    View Details
                </Link>
            </Card.Body>
        </Card>
    );
};

export default MovieCard;