import React from 'react'
import im from "../../assets/ben.png"

function Informetion() {
  return (
   <>
   
             
          <div className="max-w-[1320px] mx-auto">
            
           
                   <div className="flex justify-center">
                            
                           <div className="w-2/5">
                                <img className='pt-[100px] ' src={im} alt="" />
                                <div className="">
                                <h3 className='text-[50px] text-[black] font-[Open_Sans pt-[30px]' >Great news, ShopeeFood is now in Shopee App!</h3>
                                <p className='pt-[30px] text-[20px] text-[#000000c0]' >ShopeeFood is a food delivery service feature in the Shopee application. Download the Shopee app and enjoy food from your favourite restaurants now!</p>
                                <h3 className='pt-[50px] text-3xl' >Piping hot deals await you</h3>
                            </div>
                            </div> 
                            
                   </div>

          </div>
   
   
   </>
  )
}

export default Informetion