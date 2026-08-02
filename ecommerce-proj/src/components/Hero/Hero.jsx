import HeroStyle from '../Hero/Hero.module.css'
import { FaCheck } from "react-icons/fa";
import React from 'react'
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <>
        <div className={`hero-sec text-center align-items-center justify-items-center py-5  ${HeroStyle.heroBg}`}>
          <div className='info m-3'>
            <h1>THE LIFESTYLE<br/>COLLECTION</h1>
            <h3>
              Shop quality products for everyday living,<br/>Made for you.
            </h3>
          </div>
          <div className='buttons d-flex gap-3 align-items-center justify-content-center m-3'>
            <Link to={`/shop`} className={`btn btn-primary btn-lg ${HeroStyle.btnPrimary}`}>shop now</Link>
            <Link to={`/about`} className={`btn btn-secondary btn-lg ${HeroStyle.btnSecondary}`}>learn more</Link>
          </div>
          <div>
            <ul className="d-flex justify-content-center gap-4 mt-4 list-unstyled">
                <li><FaCheck /> Quality</li>
                <li><FaCheck /> Variety</li>
                <li><FaCheck/> Value</li>
            </ul>
        </div>
        </div>
    </>
  )
}
