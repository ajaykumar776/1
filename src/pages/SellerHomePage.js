

import NavBazaar from 'components/bazaar/common/NavBazaar'
import SellerHome from 'components/bazaar/sellerBazaar/SellerHome'
import React from 'react'

const SellerHomePage = () => {
  return (
      <div className="bg-white">
        <div className="max-w-[1220px] mx-auto font-inter h-[80vh]">
          <NavBazaar />
          <div>
            <SellerHome/>
          </div>
        </div>
      </div>
  )
}

export default SellerHomePage