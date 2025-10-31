import { useDispatch, useSelector } from "react-redux"
import { Link } from "react-router-dom"
import { productSelector,  
getProducts,
  deleteProduct,
 } from "../features/productSlice"
import { useEffect } from "react"

const ShowProducts = () => {
  const dispatch = useDispatch()
  const products = useSelector(productSelector.selectAll)

  useEffect(()=>{
    dispatch(getProducts())
  },[dispatch])
  return (
    <div className="box mt-5">
      <Link to="add" className="button is-success">
        Add New
      </Link>
      <table className="table is-striped is-fullwidth">
        <thead>
          <tr>
            <th>No</th>
            <th>Name</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Photo</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, index) => (
            <tr key={product.id}>
              <td>{index + 1}</td>
              <td>{product.name}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>
              <td>{product.photo}</td>
              <td>{product.description}</td>
              <td>
                <Link
                  to={`edit/${product.id}`}
                  className="button is-info is-small"
                >
                  Edit
                </Link>
                <button
                  onClick={() => dispatch(deleteProduct({id: product.id}))}
                  className="button is-danger is-small"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>  )
}

export default ShowProducts