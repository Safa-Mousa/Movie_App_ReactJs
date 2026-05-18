import React from 'react';
import { useSelector } from 'react-redux';
import { Container, Row, Col } from 'react-bootstrap';
import MovieCard from '../../components/Card';

export default function Favorite() {

    const favorites = useSelector((state) => state.favorites.items);

    return (
        <Container className="my-5">
            <h2 className="mb-4">My Favorite Movies</h2>
            {favorites.length > 0 ? (
                <Row xs={1} md={2} lg={4} className="g-4">
                    {favorites.map((movie) => (
                        <Col key={movie.id}>
                            <MovieCard movie={movie} />
                        </Col>
                    ))}
                </Row>
            ) : (
                <div className="text-center mt-5">
                    <h4>Your favorite is empty</h4>
                </div>
            )}
        </Container>
    );
}