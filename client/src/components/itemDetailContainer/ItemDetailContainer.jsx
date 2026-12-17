import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import { getProductById } from '../../api/products';
import { addRecentlyViewed } from '../../utils/recentlyViewed';
import ItemDetail from '../itemDetail/ItemDetail.jsx';



const ItemDetailContainer = () => {
    const { id } = useParams();
    const [ product, setProduct ] = useState(null);
    const [ error, setError ] = useState(null);

    useEffect(() =>{
        setError(null);
        setProduct(null);
        getProductById(id)
            .then((data) => {
                setProduct(data);
                addRecentlyViewed(data);
            })
            .catch((e) => {
                console.error("Error al traer el producto", e);
                setError(e);
            });
    }, [id])

    if (error) {
        // 404/400: el producto no existe; cualquier otro error es que el server no respondió
        const notFound = error.status === 404 || error.status === 400;
        return <div className="status-message">{notFound ? "No encontramos este producto." : "No pudimos cargar el producto. Probá de nuevo en un rato."}</div>
    }

    if (!product) {
        return <div className="status-message">Cargando...</div>
    }

    // key: al cambiar de producto se reinicia el estado del detalle (foto, cantidad)
    return(
        <ItemDetail key={product._id} product={product} />
    )
}

export default ItemDetailContainer;
