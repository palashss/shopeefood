import React from 'react'
import cad from "../../assets/ca1.png"
import cad2 from "../../assets/ca2.png"
import cad3 from "../../assets/ca3.png"

function Card() {
  return (
    <>
    
   <div className="bg-[#e2810a3e]">
     <div className="max-w-[1320px] mx-auto">
        <div className=" flex gap-[20%]  pt-[96px]">
            <div className="w-1/3">
                <img src={cad} alt="" />
                <h3 className='pt-[15px] text-[25px] text-[black]' >Delivered Right Away</h3>
                <p className='pt-[20px] text-[15px] text-[#000000ad]' >Feed your cravings with your favourite foods delivered to you, wherever you are and whenever you want.</p>
            </div>
            <div className="w-1/3">
                <img src={cad2} alt="" />
                <h3 className='pt-[15px] text-[25px] text-[black]' >Pay Less for More</h3>
                <p className='pt-[20px] text-[15px] text-[#000000c5]' >Enjoy attractive promotions for various restaurants and order more at lower prices.</p>
            </div>
            <div className="w-1/3">
                <img src={cad3} alt="" />
                <h3 className='pt-[15px] text-[25px] text-[black]' >Food for All Cravings</h3>
                <p className='pt-[20px] text-[15px] text-[#000000c5]' >From local fare to restaurant favourites, our wide selection of foods will definitely satisfy all your cravings.</p>
            </div>
        </div>
    </div>
   </div>
    
    </>
  )
}

export default Card