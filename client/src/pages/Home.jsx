import React, { useEffect, useState } from 'react'
import '../styles/Home.css'
import HomeBanner from '../images/home-banner-2.png'
import Products from '../components/Products'
import Footer from '../components/Footer'
import FlashSale from '../components/FlashSale'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Home = () => {

  const navigate = useNavigate();

  const [bannerImg, setBannerImg] = useState();

  useEffect(() => {
    fetchBanner();
  }, [])

  const fetchBanner = async () => {
    await axios.get('http://localhost:5000/api/admin/banner').then(
      (response) => {
        setBannerImg(response.data);
      }
    )
  }

  return (
    <div className="HomePage">
      <div className="home-banner">
        {bannerImg ?
          <img src={bannerImg} alt="" />
          :
          ""}
      </div>

      <div className="home-categories-container">

        <div className="home-category-card" onClick={() => navigate('/category/Vegetables')}>
          <img src="https://media.istockphoto.com/id/1205244503/photo/variety-of-fresh-organic-vegetables-and-fruits-in-the-garden.jpg?s=612x612&w=0&k=20&c=B3kivXpZ_uXQ3_bte-o_CttS95WfB3Y8R6Iix8eD5fE=" alt="" />
          <h5>Vegetables</h5>
        </div>

        <div className="home-category-card" onClick={() => navigate('/category/Fruits')}>
          <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZnJlc2glMjBmcnVpdHN8ZW58MHx8MHx8fDA%3D" alt="" />
          <h5>Fruits</h5>
        </div>

        <div className="home-category-card" onClick={() => navigate('/category/Dairy')}>
          <img src="https://images.unsplash.com/photo-1628088062854-d1870b4553da?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZGFpcnl8ZW58MHx8MHx8fDA%3D" alt="" />
          <h5>Dairy</h5>
        </div>

        <div className="home-category-card" onClick={() => navigate('/category/Snacks')}>
          <img src="https://media.istockphoto.com/id/1149135424/photo/salty-snacks.jpg?s=612x612&w=0&k=20&c=tqXo1H7K7WJfs4C8A3Xh2k5V5N1eK2eZ3h9Q0a7g0iU=" alt="" />
          <h5>Snacks</h5>
        </div>

        <div className="home-category-card" onClick={() => navigate('/category/Beverages')}>
          <img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmV2ZXJhZ2VzfGVufDB8fDB8fHww" alt="" />
          <h5>Beverages</h5>
        </div>

      </div>


      <div id='products-body'></div>
      <Products category='all' />


      <Footer />
    </div>
  )
}

export default Home