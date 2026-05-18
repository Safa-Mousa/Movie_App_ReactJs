import { useEffect, useState } from 'react';
import MovieCard from '../../components/Card'; 
import { Container, Row, Col, Pagination, Spinner } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { moviesAction } from '../../store/slices/movies.js';
import { useTranslation } from 'react-i18next';

export default function Movies() {
    const [searchMovie, setSearchMovie] = useState("");
    const [page, setPage] = useState(1);
    const { i18n } = useTranslation();
    const dispatch = useDispatch();
    const { movies, loading, error } = useSelector((state) => state.movies);

    useEffect(() => {
        dispatch(moviesAction(page));
    }, [page, dispatch, i18n.language]);

    const filteredMovies = movies?.filter(movie => 
        movie.title.toLowerCase().includes(searchMovie.toLowerCase())
    );

    return (
        <Container className="mt-4">
            <Row className="justify-content-center mb-5">
                <Col md={6}>
                    <input 
                        type="text"
                        placeholder="Search for a movie..."
                        className="p-3 shadow-sm form-control"
                        value={searchMovie}
                        onChange={(e) => setSearchMovie(e.target.value)}
                    />
                </Col>
            </Row>

            {loading ? (
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "40vh" }}>
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : error ? (
                <h1 className="text-center text-danger">{error}</h1>
            ) : (
                <Row className='g-4'>
                    {filteredMovies?.map(movie => (
                        <Col key={movie.id} sm={12} md={6} lg={3}>
                            <MovieCard movie={movie} />
                        </Col>
                    ))}
                </Row>
            )}

            <div className="d-flex justify-content-center mt-5 mb-5">
                <Pagination>
                    <Pagination.Prev disabled={page === 1} onClick={() => setPage(page - 1)} />
                    <Pagination.Item active>{page}</Pagination.Item>
                    <Pagination.Next onClick={() => setPage(page + 1)} />
                </Pagination>
            </div>
        </Container>
    );
}