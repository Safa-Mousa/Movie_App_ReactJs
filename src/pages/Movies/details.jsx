import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router'; 
import { getMovieDetails } from '../../services/moviesapi.js';
import { Container, Row, Col, Badge } from 'react-bootstrap';
import { FaStar } from "react-icons/fa";

export default function Details() {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);

    useEffect(() => {
        getMovieDetails(id)
            .then(res => setMovie(res.data))
            .catch(err => console.error(err));
    }, [id]);

    if (!movie) return <div className="text-center mt-5">Loading...</div>;

    return (
        <Container className="mt-5">
            <Row>
                <Col md={4}>
                    <img 
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt=""className="img-fluid rounded shadow"/>
                </Col>
                <Col md={8}>
                    <h1 className="display-4">{movie.title}</h1>
                    <p className="lead text-muted">{movie.tagline}</p>
                    <br />
                    <h4>Overview</h4>
                    <p>{movie.overview}</p>
                    <div className="mt-4">
                        <Badge bg="info" className="me-2 p-2">Release: {movie.release_date}</Badge>
                        <Badge bg="info" className="p-2">Rating: {movie.vote_average} <FaStar style={{color:"gold"}} /> </Badge>
                        
                    </div>
                    <div className="mt-4">
                        <Badge bg="warning" className="me-2 p-2">Original Language: {movie.original_language}</Badge>
                        <Badge bg="warning" className="p-2">Vote Count: {movie.vote_count}  </Badge>
                        
                    </div>
                </Col>
            </Row>
        </Container>
    );
}