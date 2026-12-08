import { useState } from 'react';
import ListProduct from './components/ListProduct';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [gioHang, setGioHang] = useState([]);

  const chonSanPham = (name, dongia) => {
    setCount((count) => count + dongia);
    setGioHang((prev) => [...prev, name]);
  };

  return (
    <main className="container">
      <h1 className="title">Danh sách Sản phẩm</h1>

      <div className="cart-box">
        <p className="cart-items">
          <strong>Sản phẩm đã chọn ({gioHang.length}): </strong>
          {gioHang.length > 0 ? gioHang.join(', ') : 'Chưa chọn sản phẩm nào'}
        </p>
        <h2 className="cart-total">
          Tổng tiền: {count.toLocaleString()} VNĐ
        </h2>
      </div>

      <ListProduct
        name="Cà phê sữa đá"
        dongia={25000}
        onClick={() => chonSanPham("Cà phê sữa đá", 25000)}
      />

      <ListProduct
        name="Trà đào cam sả"
        dongia={35000}
        onClick={() => chonSanPham("Trà đào cam sả", 35000)}
      />

      <ListProduct
        name="Trà sữa trân châu"
        dongia={40000}
        onClick={() => chonSanPham("Trà sữa trân châu", 40000)}
      />

      <ListProduct
        name="Bạc xỉu"
        dongia={29000}
        onClick={() => chonSanPham("Bạc xỉu", 29000)}
      />

      <ListProduct
        name="Nước ép cam"
        dongia={30000}
        onClick={() => chonSanPham("Nước ép cam", 30000)}
      />

      <h1 className="footer-name">18-Nguyễn Văn Nhơn</h1>
    </main>
  );
}

export default App;