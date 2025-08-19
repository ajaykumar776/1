

import NavBazaar from 'components/bazaar/common/NavBazaar'
import MyServices from 'components/bazaar/sellerBazaar/MyServices'
import HomeWedLayout from 'components/HomeFeed/HomeWedLayout'
import React from 'react'

const SellerServicesPage = () => {
  return (
    <div className="">
      <div className="max-w-[1220px] mx-auto font-inter">
        <NavBazaar />
        <div>
          <MyServices/>
        
        </div>
      </div>
    </div>
  )
}

export default SellerServicesPage