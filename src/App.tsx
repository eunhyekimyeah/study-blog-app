import React from 'react';
import logo from './logo.svg';
import './App.css';
import { Routes, Route, Navigate, Link} from 'react-router-dom';

function App() {
  return (
    <>
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/posts">Posts</Link></li>
        <li><Link to="/posts/:id">Post Detail</Link></li>
        <li><Link to="/posts/new">Post New</Link></li>
        <li><Link to="/posts/edit/:id">Post Edit</Link></li>
        <li><Link to="/profile">Profile</Link></li>
      </ul>
      <Routes>
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/posts" element={<h1>Post List Page</h1>} />
        <Route path="/posts/:id" element={<h1>Post Detail Page</h1>} />
        <Route path="/posts/new" element={<h1>Post New Page</h1>} />
        <Route path="/posto/edit/:id" element={<h1>Post Edit Page</h1>} />
        <Route path="/profile" element={<h1>Profile Page</h1>} />

        {/* 정의하지 않은 패스로 접근하면 디폴트 페이지로 home 보이게 */}
        <Route path="*" element={<Navigate replace to='/' />} />
      </Routes>
    </>
    
  );
}

export default App;
