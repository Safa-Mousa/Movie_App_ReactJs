import { useEffect, useState } from "react";
import axiosInstance from "../services/axiosInstance";

const useFetch = (url, params = {}) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
        try {
            setLoading(true);
            const res = await axiosInstance.get(url, { params }); 
            if (isMounted) {
                setData(res.data);
                setError(null);
            }
        } catch (err) {
            if (isMounted) setError(err.message);
        } finally {
            if (isMounted) setLoading(false);
        }
    };

    fetchData();
    return () => { isMounted = false; };
}, [url, JSON.stringify(params)]);
    return { data, loading, error };
};

export default useFetch;
