import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ShowProduct from "./components/showProducts";
import AddProduct from "./components/addProduct";
import EditProduct from "./components/editProduct";

function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <Routes>
          <Route path="/" element={<ShowProduct />} />
          <Route path="add" element={<AddProduct/>} />
          <Route path="edit/:id" element={<EditProduct/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;