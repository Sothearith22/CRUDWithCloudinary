import React from 'react'
import { Route, Routes } from 'react-router-dom'
import { Master } from '../layouts/Master'
import { ProductList } from '../pages/ProductList'

import EditProduct from '../pages/EditProduct'
import { AddProduct } from '../pages/AddProduct'



export const AppRoute = () => {
  return (
    <div>

            <Routes>
                <Route path='/'element={<Master/>}>
                    <Route index element={<ProductList/>}/>
                    <Route path='/create' element={<AddProduct/>} />
                    <Route path='/edit/:id' element={<EditProduct/>}/>
                </Route>
            </Routes>
      
    </div>
  )
}
