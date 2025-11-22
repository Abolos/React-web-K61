import React, { useEffect, useState } from "react";
import { getProductCategory } from "../../services/Api";
import ProductItems from "../../shared/components/product-items";
import { useParams } from "react-router-dom";
import { getCategory } from "../../services/Api";

const Category = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState({});
  const [totalItems, setTotalItems] = useState(0);
  const { id } = useParams();
  useEffect(() => {
    getProductCategory(id, {
      params: {
        limit: 9,
      },
    })
      .then(({ data }) =>{
         setProducts(data.data);
         setTotalItems(data.pages.totalItems)
      })
      .catch((error) => console.log(error));

    getCategory(id)
      .then(({ data }) => setCategory(data.data))
      .catch((error) => console.log(error));
  }, [id]);
  return (
    <>
      <div>
        {/*	List Product	*/}
        <div className="products">
          <h3>{category.name} (hiện có {totalItems} sản phẩm)</h3>
          <div className="product-list card-deck">
            {products.map((item, index) => {
              return <ProductItems key={index} item={item} />;
            })}
          </div>
        </div>
        {/*	End List Product	*/}
        <div id="pagination">
          <ul className="pagination">
            <li className="page-item">
              <a className="page-link" href="#">
                Trang trước
              </a>
            </li>
            <li className="page-item active">
              <a className="page-link" href="#">
                1
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                3
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                Trang sau
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Category;
