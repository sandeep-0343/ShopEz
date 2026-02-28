import React, { useEffect, useState } from 'react'
import '../../styles/Admin.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';

const Admin = () => {

  const navigate = useNavigate();

  const [userCount, setUserCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [ordersCount, setOrdersCount] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);

  useEffect(() => {
    if (localStorage.getItem('userType') === 'admin') {
      navigate('/admin')
    }
  }, [localStorage])


  useEffect(() => {
    fetchCountData();
  }, [])

  const fetchCountData = async () => {
    await axios.get('http://localhost:5000/api/admin/users').then(
      (response) => {
        setUserCount(response.data.length - 1);
      }
    )
    await axios.get('http://localhost:5000/api/products').then(
      (response) => {
        setProductCount(response.data.length);
      }
    )
    await axios.get('http://localhost:5000/api/orders').then(
      (response) => {
        setOrdersCount(response.data.length);
        const revenue = response.data.reduce((acc, order) => {
          if (order.orderStatus !== 'cancelled') {
            return acc + ((order.price - (order.price * order.discount) / 100) * order.quantity);
          }
          return acc;
        }, 0);
        setTotalRevenue(Math.floor(revenue));
      }
    )

  }





  const [banner, setBanner] = useState('');
  const updateBanner = async () => {
    await axios.post('http://localhost:5000/api/admin/banner', { banner }).then(
      (response) => {
        alert("Banner updated");
        setBanner('');
      }
    )
  }




  return (
    <div className="admin-page">

      <div>
        <div className="admin-home-card">
          <h5>Total users</h5>
          <p>{userCount}</p>
          <button onClick={() => navigate('/all-users')}>View all</button>
        </div>
      </div>

      <div>
        <div className="admin-home-card">
          <h5>All Products</h5>
          <p>{productCount}</p>
          <button onClick={() => navigate('/all-products')}>View all</button>
        </div>
      </div>

      <div>
        <div className="admin-home-card">
          <h5>All Orders</h5>
          <p>{ordersCount}</p>
          <button onClick={() => navigate('/all-orders')}>View all</button>
        </div>
      </div>

      <div>
        <div className="admin-home-card" style={{ backgroundColor: '#f1f8e9' }}>
          <h5>Sales Summary</h5>
          <p>&#8377;{totalRevenue}</p>
          <h6>Total Revenue</h6>
        </div>
      </div>

      <div>
        <div className="admin-home-card">
          <h5>Add Product</h5>
          <p>(new)</p>
          <button onClick={() => navigate('/new-product')}>Add now</button>
        </div>
      </div>

      <div>
        <div className="admin-banner-input admin-home-card">
          <h5>Update banner</h5>
          <div className="form-floating">
            <input type="text" className="form-control" id="floatingURLInput" value={banner} onChange={(e) => setBanner(e.target.value)} />
            <label htmlFor="floatingURLInput" >Banner url</label>
          </div>
          <button onClick={updateBanner}>Update</button>
        </div>
      </div>


    </div>
  )
}

export default Admin