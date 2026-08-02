import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Loader from '../Loader/Loader';
import { Link } from 'react-router-dom';

export default function Shop() {
  const [products,setProducts]=useState([]);
  let [isLoading,setLoading]=useState(true);
  async function getProducts() {
    try{
      let {data}= await axios.get('https://fakestoreapi.com/products');
      setProducts(data);
      
    } catch(error){
      console.log(`error:${error}`)
    } finally{
      setLoading(false);
    }
  }
  useEffect(() => {
    getProducts();
  },[]);

  return (
    <>
    <div className='container w-100 h-100 '>
      <h2>Products</h2>
      <div className='row gap-2'>
        {isLoading ? <div className=' text-center col-12'><Loader /></div> : (products.map((product)=>
        <ProductContainer key={product.id} product={product} />))}
      </div>
    </div>
    </>
  )
}
``
function ProductContainer({ product }) {
  return (
    <>
      <div className="col-lg-3 col-md-4 col-sm-6">
        <div className="card h-100">
          <img src={product.image} alt={product.title} className="w-100 object-fit-contain"
            style={{ height: '250px' }}
          />
          <div className="card-body d-flex flex-column">
            <h5 className="card-title" style={{minHeight: "60px",overflow: "hidden",}}>{product.title}</h5>
            <p className="card-text mt-auto">${product.price}</p>
            <Link to={`/shop/${product.id}`} className="btn btn-primary d-flex justify-content-center align-items-center text-center w-100 mt-auto">
              view product
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}