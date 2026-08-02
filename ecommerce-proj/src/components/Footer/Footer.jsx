import React from 'react'
import { Link} from 'react-router-dom'
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";

export default function Footer() {
  return (
    <>
    <div className='bg-dark text-white text-center p-3'>
        <ul className='d-flex flex-row list-unstyled text-center justify-content-center'>
          <li className="nav-item p-2">
            <a className="nav-link text-white fs-4" href="https://www.facebook.com/" target="_blank"><FaFacebook /></a>
          </li>
          <li className="nav-item p-2">
            <a className="nav-link text-white fs-4" href="https://www.instagram.com/" target="_blank"><FaInstagram /></a>
          </li>
          <li className="nav-item p-2">
            <a className="nav-link text-white fs-4" href="https://www.tiktok.com/" target="_blank"><FaTiktok /></a>
          </li>
        </ul>
      <div>
        <p className="mb-0"><b>All rights reserved &copy;</b></p>
      </div>
    </div>
    </>
  )
}