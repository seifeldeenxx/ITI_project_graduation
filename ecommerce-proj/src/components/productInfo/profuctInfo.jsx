import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import Loader from "../Loader/Loader";

export default function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [isLoading, setLoading] = useState(true);

  async function getProduct() {
    try {
      const { data } = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );

      setProduct(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="text-center my-5">
        <Loader />
      </div>
    );
  }

  return (
    <>
        <div className="container mt-5">
            <div className="row align-items-center">
            <div className="col-md-5 text-center">
                <img
                src={product.image}
                alt={product.title}
                className="img-fluid"
                style={{ maxHeight: "400px" }}
                />
            </div>

            <div className="col-md-7">
                <h2>{product.title}</h2>
                <h4 className="text-primary">${product.price}</h4>

                <p>{product.description}</p>

                <button className="btn btn-dark ">
                Add to Cart
                </button>
            </div>
            </div>
        </div>
    </>
  );
}