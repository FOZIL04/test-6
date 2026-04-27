import React from 'react'
import { Link } from 'react-router-dom'
import rasim from "../img/Logo (5).svg"
const Navbar = () => {
    return (
        <div>
            <section className="bg-[#232536] text-[#FFFFFF]  ">
                <div className="w-320 mx-auto ">
                    <div className="flex justify-between pt-6 pb-6 ">
                        <div className="rasim">
                            <img className='' src={rasim} alt="" />
                        </div>
                        <div className="box1">
                            <Link className='mr-6 ' to="/">Home</Link>
                            <Link className="mr-6 " to="/Blog" > blog</Link>
                            <Link className='mr-6  ' to="/About">About us</Link>
                            <Link className='mr-20' to="/Register">Register</Link>
                            <Link className='w-36 h-6  bg-[#FFFFFF] text-[#232536]' to="/Login">Login</Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Navbar
