import React from 'react'
import logo from "../../assets/logo.png"

function Menu() {
  return (
    <>
    <div className=" bg-[#e2810a7a]">
        
            <div className="max-w-[1320px] mx-auto">

                <div className="flex justify-between items-center ">
                    <div className=" pb-px-[20px]">
                        <img  src={logo} alt="" />
                    </div>
                    <div className="text-[#ff1100]">
                        <ul className='flex gap-6 text-3xl' >
                            <li><a href="#"></a>Home</li>
                            <li><a href="#"></a>Merchants</li>
                            <li><a href="#"></a>Driver</li>
                            <li><a href="#"> FAQ</a></li>
                            <li><a href="#"> Join us</a></li>
                           <div className=" border-amber-300"> <a  href="#">Download</a></div>
                        </ul>
                    </div>
                </div>
            </div>
    </div>
    </>
  )
}

export default Menu