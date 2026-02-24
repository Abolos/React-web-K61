import React, { useEffect, useState } from "react";
import { getProducts } from "../../services/Api";
import ProductItems from "./../../shared/components/product-items";
import Loading from "../../shared/components/Loading/Loading";
import PopupAv from "../../shared/PopupAv/PopupAv";
const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newProducts, setNewProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getProducts({ params: { is_featured: true, limit: 6 } })
      .then((response) => {
        setFeaturedProducts(response.data?.data);
      })
      .catch((error) => {
        console.error("There was an error fetching the products!", error);
      });
    getProducts({ params: { limit: 6 } })
      .then((response) => {
        setNewProducts(response.data?.data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("There was an error fetching the products!", error);
      });
  }, []);

  return (
    <>
      {/*	Feature Product	*/}
      <div className="products">
        <h3>Sản phẩm nổi bật</h3>
        <div className="product-list card-deck">
          {isLoading ? (
            <Loading color="warning" />
          ) : (
            featuredProducts.map((product, index) => {
              return <ProductItems key={index} item={product} />;
            })
          )}
        </div>
      </div>
      {/*	End Feature Product	*/}
      {/*	Latest Product	*/}
      <div className="products">
        <h3>Sản phẩm mới</h3>
        <div className="product-list card-deck">
          {isLoading ? (
            <Loading  />
          ) : (
            newProducts.map((product, index) => {
              return <ProductItems key={index} item={product} />;
            })
          )}
        </div>
      </div>
      {/*	End Latest Product	*/}
      <PopupAv imgUrl="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"/>
    </>
  );
};

export default Home;
