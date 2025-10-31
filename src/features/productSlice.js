import { createSlice,createAsyncThunk, createEntityAdapter } from "@reduxjs/toolkit";
import axios from "axios";

export const getProducts = createAsyncThunk(
    "products/getProducts",
    async () => {
        const response = await axios.get("http://localhost:3000/products");
        return response.data.data;
    }
);

export const saveProduct = createAsyncThunk(
    "products/saveProduct",
    async (formData) => {
        const response = await axios.post("http://localhost:3000/products", formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data.data;
    }
);

export const updateProduct = createAsyncThunk(
    "products/updateProduct",
    async ({id, formData}) => {
        const response = await axios.put("http://localhost:3000/products/"+ id, formData, {
            headers: {
                'Content-Type': 'multipart/form-data'
            }
        });
        return response.data.data;
    }
);


export const deleteProduct = createAsyncThunk(
    "products/deleteProduct",
    async ({id}) => {
        const response = await axios.delete("http://localhost:3000/products/"+id);
        return response.data.data;
    }
);

const productEntity = createEntityAdapter({
      selectId: (product) => product.id,
})

const productSlice = createSlice({
    name: "product",
    initialState: productEntity.getInitialState(),
    extraReducers: (builder) => {
        builder
            .addCase(getProducts.fulfilled, (state, action) => {
                productEntity.setAll(state, action.payload);
            })
            .addCase(saveProduct.fulfilled, (state, action) => {
                productEntity.addOne(state, action.payload);
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                productEntity.removeOne(state, action.payload);
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                productEntity.updateOne(state, {
                    id: action.payload.id,
                    updates: action.payload,
                });
            });
    }
});

export default productSlice.reducer;

export const productSelector = productEntity.getSelectors(
    (state)=>state.product
)