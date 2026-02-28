import React from 'react'
import '../styles/Footer.css'

const Footer = () => {
  return (
    <div className="Footer">
      <h4>@ShopSmart - One Destination for all your needs....</h4>
      <div className="footer-body">

        <ul>
          <li>Home</li>
          <li>Categories</li>
          <li>All products</li>
        </ul>

        <ul>
          <li>Cart</li>
          <li>Profile</li>
          <li>Orders</li>
        </ul>

        <ul>
          <li>Vegetables</li>
          <li>Fruits</li>
          <li>Dairy</li>
        </ul>

        <ul>
          <li>Snacks</li>
          <li>Beverages</li>
          <li>Specials</li>
        </ul>


      </div>
      <div className="footer-bottom">
        <p>@ ShopSmart.com - All rights reserved</p>
      </div>
    </div>
  )
}

export default Footer