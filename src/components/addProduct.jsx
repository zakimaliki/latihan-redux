import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveProduct } from "../features/productSlice";

const AddProduct = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [saveImage, setSaveImage] = useState(null);
  const [description, setDescription] = useState("");
  const dispatch = useDispatch()
  const navigate = useNavigate()


function handleUpload(e) {
        console.log(e.target.files[0]);
        const uploader = e.target.files[0];
        setSaveImage(uploader);
}

  const createProduct = async(e)=>{
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("stock", stock);
    formData.append("price", price);
    formData.append("photo", saveImage);
    formData.append("description", description);
    await dispatch(saveProduct(formData));
    navigate("/");
  }
  return (
    <div>
      <form onSubmit={createProduct} className="box mt-5">
        <div className="field">
          <label className="label">Name</label>
          <div className="control">
            <input
              type="text"
              className="input"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label className="label">Price</label>
          <div className="control">
            <input
              type="text"
              className="input"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label className="label">Stock</label>
          <div className="control">
            <input
              type="text"
              className="input"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <label className="label">Photo</label>
          <div className="control">
            <input
              type="file"
              className="input"
              placeholder="Photo"
              onChange={handleUpload}
            />
          </div>
        </div>
         <div className="field">
          <label className="label">Description</label>
          <div className="control">
            <input
              type="text"
              className="input"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
        <div className="field">
          <button className="button is-success">Submit</button>
        </div>
      </form>
    </div>
  );
}

export default AddProduct