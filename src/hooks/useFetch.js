import { useEffect, useState } from "react";

function useFetch (url) {

    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        const fetchData = async () => {
            try {
                setLoading(true);

                const response = await fetch("https://jsonplaceholder.typicode.com/posts")
                const result = await response.json();

                setData(result);
                setError(null);

            } catch (err) {
                console.error(err)
                setError("Error al cargar");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url])

    return{data, loading, error};
}

export default useFetch;