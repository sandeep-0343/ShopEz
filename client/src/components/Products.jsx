import React, { useEffect, useState } from 'react'
import '../styles/Products.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Products = (props) => {

    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [visibleProducts, setVisibleProducts] = useState([]);

    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {

        await axios.get('http://localhost:5000/api/products').then(
            (response) => {
                if (props.category === 'all') {
                    setProducts(response.data);
                    setVisibleProducts(response.data);
                } else {
                    setProducts(response.data.filter(product => product.category === props.category));
                    setVisibleProducts(response.data.filter(product => product.category === props.category));
                }
            }
        )
        await axios.get('http://localhost:5000/api/admin/categories').then(
            (response) => {
                setCategories(response.data);
            }
        )
    }


    const [sortFilter, setSortFilter] = useState('popularity');
    const [categoryFilter, setCategoryFilter] = useState([]);
    const [priceFilter, setPriceFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');


    const handleCategoryCheckBox = (e) => {
        const value = e.target.value;
        if (e.target.checked) {
            setCategoryFilter([...categoryFilter, value]);
        } else {
            setCategoryFilter(categoryFilter.filter(size => size !== value));
        }
    }


    const handlePriceCheckBox = (e) => {
        setPriceFilter(e.target.value);
    }

    const handleSortFilterChange = (e) => {
        const value = e.target.value;
        setSortFilter(value);
        if (value === 'low-price') {
            setVisibleProducts(visibleProducts.sort((a, b) => a.price - b.price))
        } else if (value === 'high-price') {
            setVisibleProducts(visibleProducts.sort((a, b) => b.price - a.price))
        } else if (value === 'discount') {
            setVisibleProducts(visibleProducts.sort((a, b) => b.discount - a.discount))
        }
    }


    useEffect(() => {
        let filtered = products;

        if (searchQuery) {
            filtered = filtered.filter(product => product.title.toLowerCase().includes(searchQuery.toLowerCase()) || product.description.toLowerCase().includes(searchQuery.toLowerCase()));
        }

        if (categoryFilter.length > 0) {
            filtered = filtered.filter(product => categoryFilter.includes(product.category));
        }

        if (priceFilter !== 'all') {
            if (priceFilter === 'under500') {
                filtered = filtered.filter(product => product.price < 500);
            } else if (priceFilter === '500to1000') {
                filtered = filtered.filter(product => product.price >= 500 && product.price <= 1000);
            } else if (priceFilter === 'over1000') {
                filtered = filtered.filter(product => product.price > 1000);
            }
        }

        setVisibleProducts(filtered);

    }, [categoryFilter, priceFilter, searchQuery, products])





    return (
        <div className="products-container">
            <div className="products-filter">
                <h4>Filters</h4>

                <div className="filter-search" style={{ marginBottom: "20px" }}>
                    <input type="text" placeholder="Search products..." className="form-control" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                </div>

                <div className="product-filters-body">

                    <div className="filter-sort">
                        <h6>Sort By</h6>
                        <div className="filter-sort-body sub-filter-body">

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="flexRadioDefault" id="filter-sort-radio1" value="popularity" checked={sortFilter === 'popularity'} onChange={handleSortFilterChange} />
                                <label class="form-check-label" for="filter-sort-radio1" >
                                    Popular
                                </label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="flexRadioDefault" id="filter-sort-radio2" value="low-price" checked={sortFilter === 'low-price'} onChange={handleSortFilterChange} />
                                <label class="form-check-label" for="filter-sort-radio2">
                                    Price (low to high)
                                </label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="flexRadioDefault" id="filter-sort-radio3" value="high-price" checked={sortFilter === 'high-price'} onChange={handleSortFilterChange} />
                                <label class="form-check-label" for="filter-sort-radio3">
                                    Price (high to low)
                                </label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="flexRadioDefault" id="filter-sort-radio4" value="discount" checked={sortFilter === 'discount'} onChange={handleSortFilterChange} />
                                <label class="form-check-label" for="filter-sort-radio4">
                                    Discount
                                </label>
                            </div>

                        </div>
                    </div>

                    {props.category === 'all' ?
                        <div className="filter-categories">
                            <h6>Categories</h6>
                            <div className="filter-categories-body sub-filter-body">

                                {categories.map((category) => {
                                    return (
                                        <div class="form-check">
                                            <input class="form-check-input" type="checkbox" value={category} id={'productCategory' + category} checked={categoryFilter.includes(category)} onChange={handleCategoryCheckBox} />
                                            <label class="form-check-label" for={'productCategory' + category}>
                                                {category}
                                            </label>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        :

                        ""
                    }


                    <div className="filter-gender">
                        <h6>Price Range</h6>
                        <div className="filter-gender-body sub-filter-body">

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="priceRadio" value="all" id="filter-price-1" checked={priceFilter === 'all'} onChange={handlePriceCheckBox} />
                                <label class="form-check-label" for="filter-price-1">
                                    All Prices
                                </label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="priceRadio" value="under500" id="filter-price-2" checked={priceFilter === 'under500'} onChange={handlePriceCheckBox} />
                                <label class="form-check-label" for="filter-price-2">
                                    Under ₹500
                                </label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="priceRadio" value="500to1000" id="filter-price-3" checked={priceFilter === '500to1000'} onChange={handlePriceCheckBox} />
                                <label class="form-check-label" for="filter-price-3">
                                    ₹500 - ₹1000
                                </label>
                            </div>

                            <div class="form-check">
                                <input class="form-check-input" type="radio" name="priceRadio" value="over1000" id="filter-price-4" checked={priceFilter === 'over1000'} onChange={handlePriceCheckBox} />
                                <label class="form-check-label" for="filter-price-4">
                                    Over ₹1000
                                </label>
                            </div>

                        </div>
                    </div>

                </div>
            </div>


            <div className="products-body">
                <h3>All Products</h3>
                <div className="products">

                    {visibleProducts.map((product) => {
                        return (
                            <div className='product-item' >
                                <div className="product" onClick={() => navigate(`/product/${product._id}`)}>
                                    <img src={product.mainImg} alt="" />
                                    <div className="product-data">
                                        <h6>{product.title}</h6>
                                        <p>{product.description.slice(0, 30) + '....'}</p>
                                        <h5>&#8377; {parseInt(product.price - (product.price * product.discount) / 100)} <s>{product.price}</s><p>( {product.discount}% off)</p></h5>
                                    </div>
                                </div>
                            </div>
                        )
                    })}


                </div>
            </div>
        </div>
    )
}

export default Products