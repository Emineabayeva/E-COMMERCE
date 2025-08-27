

import React, { useEffect } from 'react'
import Mehsul from './Mehsul'
import { useGetProductsQuery } from '../redux/api/productsApi'
import toast from 'react-hot-toast'

const Mehsullar = () => {
  const { data, isLoading, error, isError } = useGetProductsQuery()

  useEffect(() => {
    if (isError) {
      toast.error(error?.data?.message || "Xəta baş verdi")
    }
  }, [isError])

  return (
    <div className='products container mx-auto py-5 gap-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 xxl:grid-cols-6'>
      {/* Each child should have unique key */}
      {
        data?.products?.map(birProduct => (
          <Mehsul key={birProduct._id} mehsulunId={birProduct._id} mehsulAdiProps={birProduct.name} mehsulQiymetiProps = {birProduct.price} mehsulShekiliProps = {birProduct.images[0]}/>
        ))
      }
    </div>
  )
}

export default Mehsullar
