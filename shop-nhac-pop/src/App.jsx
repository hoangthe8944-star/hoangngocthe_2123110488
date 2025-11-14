import React from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import Section from "./components/ProductGrid";
import ProductCard from "./components/ProductCard";
import './index.css'; // nếu bạn dùng Tailwind hoặc CSS
import './styles/footer.css'
// Import các trang
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import Cart from "./components/Cart";
import PaymentResultPage from "./components/PaymentResult";
import OrderHistoryPage from './components/OrderHistoryPage';
import Order from "./components/Order";
import SearchPage from "./components/SearchPage";
import ProductDetail from "./components/ProductDetail";
import Shop from "./components/shop";
function App() {
  const products = Array.from({ length: 10 }).map((_, i) => ({
    id: i + 1,
    title: `Album Sample #${i + 1}`,
    price: 350000,
    img: "", // thêm đường dẫn ảnh nếu có
    badge: i % 2 === 0 ? "ĐẶT TRƯỚC" : null
  }));

  // Trang home
  const HomePage = () => (
    <>
      <Banner />
      <Section title="New Arrivals">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </Section>
    </>
  );

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment-result" element={<PaymentResultPage />} />
        <Route path="/order-history" element={<OrderHistoryPage />} />
        <Route path="/order" element={<Order />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
      <Footer />

    </>
  );
}

export default App;
