

import NavBazaar from 'components/bazaar/common/NavBazaar'
import SellerOrders from 'components/bazaar/sellerBazaar/SellerOrders'
import React from 'react'

const SellerOrdersPage = () => {
  return (
    <div className="">
      <div className="max-w-[1220px] mx-auto font-inter">
      <NavBazaar />
        <div>
          <SellerOrders/>
        </div>
      </div>
    </div>
  )
}

export default SellerOrdersPage