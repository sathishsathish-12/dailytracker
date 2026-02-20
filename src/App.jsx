import { useState } from 'react'
import Nav from './nav'
import { Route, Routes } from 'react-router-dom';
import Home from './Home';
import Plans from './plans';
import Chat from './Chat';
import Category from './Category';
import Wallets from './Wallets';

import Dashboard from './profile';
import General from './General';
import Status from './Status';

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='containeR'>


      <div className='main'>
        <Nav />


        <Routes>
          <Route path="/" element={<Home />} />
              <Route path="status" element={<Status />} />
          <Route path="plans" element={<Plans />} />
          <Route path="chat" element={<Chat />} />
          <Route path="Category" element={<Category />} />
          <Route path="Wallets" element={<Wallets />} />
          <Route path="general" element={<General />} />
          <Route path="profile" element={<Dashboard />} />




        </Routes>


      </div>

    </div>

  )
}


