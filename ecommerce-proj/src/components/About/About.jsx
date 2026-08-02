import React from 'react'
import aboutImg from '../../assets/images/aboutImg.jpg'

export default function About() {
  return (
    <>
      <div className="container-fluid w-100 min-vh-100 d-flex justify-content-center align-items-center">
        <div className="row align-items-center g-5">

          <div className="col-12 col-lg-6 d-flex justify-content-center">
            <div className="about-img w-100">
              <img
                className="img-fluid w-100 border rounded"
                src={aboutImg}
                alt="onlineshopping image"
              />
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <div className="about-caption text-center text-lg-start">
              <h2>
                Elevate Your Shopping Experience
                <br />
                with Aura Store
              </h2>

              <h3 className="fs-4">
                At Aura Store, we believe that shopping is more than just
                acquiring products—it is an experience that reflects your
                lifestyle and taste.
                <br />
                We curate a modern selection of top-tier essentials,
                combining seamless navigation, sleek design, and
                uncompromising quality.
                <br />
                Explore our collection today and redefine the way you shop.
              </h3>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}