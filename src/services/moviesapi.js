import axiosInstance from './axiosInstance';

export const getAllMovies = (page = 1) => {
    return axiosInstance.get("/movie/popular", {
        params: { page }
    });
};

export const getMovieDetails = (id) => {
    return axiosInstance.get(`/movie/${id}`);
};
export const getSearchedMovie=(query)=>{
    return axiosInstance.get('/search/movie',
        {
            params:{
            query:query
        }
        }
            

    )
}