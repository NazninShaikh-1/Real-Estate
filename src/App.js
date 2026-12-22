import './App.css';
import { Routes, Route } from 'react-router-dom';
import Home from './commonpages/Home';
import Aboutus from './commonpages/Aboutus';
import Blog from './commonpages/Blog';
import Contactus from './commonpages/Contactus';
import Login from './commonpages/Login';
import Registration from './commonpages/Registration';
import Service from './commonpages/Service';
import Header from './commonpages/Header';
import Footer from './commonpages/Footer';

import BlogDetails1 from "./commonpages/BlogDetails1";
import BlogDetails2 from "./commonpages/BlogDetails2";
import BlogDetails3 from "./commonpages/BlogDetails3";
import ForgotPassword from './commonpages/ForgotPassword';


function App() {
  return (
    <>

      <Header />
      <Routes>
         <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/Aboutus" element={<Aboutus />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Contactus" element={<Contactus />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/Service" element={<Service />} />
        <Route path="/Header" element={<Header />} />
        <Route path="/Footer" element={<Footer />} />
        <Route path="/BlogDetails1" element={<BlogDetails1 />} />
        <Route path="/BlogDetails2" element={<BlogDetails2 />} />
        <Route path="/BlogDetails3" element={<BlogDetails3 />} />
     <Route path="/ForgotPassword" element={<ForgotPassword />} />

      </Routes>
      <Footer />
    </>
  );
}

export default App;
