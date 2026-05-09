import React, { useMemo, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  clearCart,
  getCartItems,
  removeFromCart,
  updateCartQuantity,
} from "../utils/cart";
import '../Styling/mycart.css'
const API_BASE_URL = "http://localhost:5533";

const buildImageUrl = (imagePath) => {
  if (!imagePath) {
    return "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80";
  }

  if (imagePath.startsWith("http")) {
    return imagePath;
  }

  return `${API_BASE_URL}${imagePath}`;
};

export default function MyCart() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [cartItems, setCartItems] = useState(getCartItems());
  const [address, setAddress] = useState({
    houseNumber: "",
    streetName: "",
    area: "",
    landmark: "",
    city: "",
  });

  const totalAmount = useMemo(() => {
    return cartItems.reduce(
      (sum, item) => sum + Number(item.price) * Number(item.quantity),
      0
    );
  }, [cartItems]);

  const handleAddressChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handlePlaceOrder = async () => {
    if (!user?._id) {
      alert("Please login first");
      return;
    }

    if (
      !address.houseNumber ||
      !address.streetName ||
      !address.area ||
      !address.city
    ) {
      alert("Please fill address details");
      return;
    }

    try {
      const payload = {
        userId: user._id,
        items: cartItems.map((item) => ({
          foodId: item._id,
          itemName: item.itemName,
          price: item.price,
          quantity: item.quantity,
          image: item.image,
        })),
        address,
        totalAmount,
      };

      const res = await axios.post(`${API_BASE_URL}/api/orders`, payload);
      clearCart();
      setCartItems([]);
      alert(`Order placed. Your order number is ${res.data.data.orderNumber}`);
      navigate("/account");
    } catch (error) {
      console.log(error);
      alert("Unable to place order");
    }
  };

  return (
    <section className="cart-page-shell">
      <div className="cart-layout">
        <div className="cart-list-card">
          <div className="cart-head-row">
            <h1>My Cart</h1>
            <Link to="/" className="cart-back-link">
              Continue shopping
            </Link>
          </div>

          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            cartItems.map((item) => (
              <article className="cart-item-row" key={item._id}>
                <img
                  src={buildImageUrl(item.image)}
                  alt={item.itemName}
                  className="cart-item-image"
                />
                <div className="cart-item-body">
                  <h3>{item.itemName}</h3>
                  <p>Rs. {item.price}</p>
                  <div className="single-food-qty">
                    <button
                      onClick={() =>
                        setCartItems(
                          updateCartQuantity(item._id, item.quantity - 1)
                        )
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        setCartItems(
                          updateCartQuantity(item._id, item.quantity + 1)
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="cart-remove-btn"
                  onClick={() => setCartItems(removeFromCart(item._id))}
                >
                  Remove
                </button>
              </article>
            ))
          )}
        </div>

        <div className="cart-summary-card">
          <h2>Delivery Details</h2>
          <div className="cart-address-grid">
            <input
              name="houseNumber"
              placeholder="House Number"
              value={address.houseNumber}
              onChange={handleAddressChange}
            />
            <input
              name="streetName"
              placeholder="Street Name"
              value={address.streetName}
              onChange={handleAddressChange}
            />
            <input
              name="area"
              placeholder="Area"
              value={address.area}
              onChange={handleAddressChange}
            />
            <input
              name="landmark"
              placeholder="Landmark"
              value={address.landmark}
              onChange={handleAddressChange}
            />
            <input
              name="city"
              placeholder="City"
              value={address.city}
              onChange={handleAddressChange}
            />
          </div>

          <div className="cart-total-row">
            <span>Total Amount</span>
            <strong>Rs. {totalAmount}</strong>
          </div>

          <button
            className="cart-order-btn"
            onClick={handlePlaceOrder}
            disabled={cartItems.length === 0}
          >
            Place An Order
          </button>
        </div>
      </div>
    </section>
  );
}
