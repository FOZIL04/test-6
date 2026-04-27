import React from 'react'
import a from "../img/Social wrapper.svg"
const Footer = () => {
  return (
    <>
    <section className="bg-[#232536] text-[#FFFFFF] ">
        <div className="w-320 mx-auto  ">
            <div className="justify-between flex items-center pt-13.5 pb-13.5">
            <div className="card">
                <p className="">Finstreet 118 2561 Fintown</p>
                <p className="">Hello@finsweet.com  020 7993 2905</p>
            </div>
            <div className="img">
                <img src={a} alt="" />
            </div>
            </div>
        </div>
    </section>
    </>
  )
}

export default Footer
