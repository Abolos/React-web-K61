import { getImageProduct } from "../ultils";
import { Link } from "react-router-dom";
const ProductItems = ({item}) =>{
    return (
        <div className="product-item card text-center">
            <Link to={`/product-detail/${item._id}`}>
              <img src={getImageProduct(item.image)} />
            </Link>
            <h4>
              <Link to={`/product-detail/${item._id}`}>{item.name}</Link>
            </h4>
            <p>
              Giá Bán: <span>{item.price}</span>
            </p>
          </div>
    )
}

export default ProductItems;