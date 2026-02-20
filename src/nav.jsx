import './nav.css'
import { useState } from 'react'
import logo from './assets/logo.png'
import { NavLink } from "react-router-dom";
import { Link } from 'react-router-dom';

import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { AiOutlineHome } from "react-icons/ai";
import { FaChartPie } from "react-icons/fa6";
import { IoChatbubbleOutline } from "react-icons/io5";
import { CiWallet } from "react-icons/ci";
import { BiCategory } from "react-icons/bi";
import { LuCrown } from "react-icons/lu";
import { CiSettings } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";
import { VscSettings } from "react-icons/vsc";
import { CiLogout } from "react-icons/ci";
import { CiTwitter } from "react-icons/ci";
import { FaDiscord } from "react-icons/fa";
import { GiCoffeeCup } from "react-icons/gi";
import { FaBars } from "react-icons/fa";
import Profile from './profile'

export default function Nav() {


  const [submenu, setSubmenu] = useState(false);

  return (
    <>

      {/* <button className="menu-btn" onClick={() => setOpen(!open)}>
        <FaBars />
      </button> */}
     
      <div className="mobile-header">
        <img src={logo} alt="logo" />
        <h3>Daily Expense Tracker</h3>
      </div>
      <aside >
        <div className={`fbox ${submenu ? "fbox2" : ""}`}>
          <div className='logo'>
            <img src={logo} alt="" />
            <h5>Daily Expense Tracker</h5>
          </div>



          <nav>
            <NavLink to="/" end> <AiOutlineHome /> Home </NavLink>
            <NavLink to="/status"> <FaChartPie /> Status </NavLink>
            <NavLink to="/chat"> <IoChatbubbleOutline /> Chat </NavLink>
            <NavLink to="/wallets"> <CiWallet /> Wallets </NavLink>
            <NavLink to="/category"> <BiCategory /> Categories </NavLink>
            <NavLink to="/plans"> <LuCrown /> Plans </NavLink>


            <div className='setting'>
              <h4 onClick={() => setSubmenu(!submenu)}>
                <CiSettings /> Setting <MdOutlineKeyboardArrowDown />
              </h4>

              {submenu && (
                <>
                  <NavLink to="/profile"> <CgProfile /> Profile </NavLink>
                  <NavLink to="/general"> <VscSettings /> General </NavLink>

                </>
              )}
            </div>
          </nav>
        </div>

        <div className='sbox'>
          <button><CiLogout /> Log Out</button>
          <h5>Creator</h5>
          <div className='sbtn'>
            <button><CiTwitter /> Ask</button>
            <button><FaDiscord /> Ask</button>
            <button><GiCoffeeCup /> Support</button>
          </div>
        </div>
      </aside>
      {/* Mobile Bottom Navigation */}
      <div className="mobile-nav">
        <Link to="/"><AiOutlineHome /></Link>
        <Link to="/status"><FaChartPie /></Link>
        <Link to="/chat"><IoChatbubbleOutline /></Link>

        <Link to="/plans" className="active">
          <LuCrown />
        </Link>

        <Link to="/profile"><CiSettings /></Link>

        {/* <button className="add-btn">+</button> */}
      </div>

    </>
  );
}
