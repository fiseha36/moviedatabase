import {useState} from 'react'
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Header from './Components/Header/Header';
import Banner from './Components/Banner/Banner';
import MovieCard from './Components/MovieCard/MovieCard';
import DisplayRow from './Components/DisplayRow/DisplayRow';
import Footer from './Components/Footer/Footer';
import AuthForm from './Components/Auth/AuthForm';

function Home() {
  return (
    <div>
      <Banner/>
      {/* <MovieCard/> */}
      <DisplayRow/>
    </div>
  );
}

function Login() {
  const navigate = useNavigate();
  return <AuthForm onAuthSuccess={() => navigate("/")} />;
}

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";

  return (
    <div>
      {!isLoginPage && <Header/>}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      {!isLoginPage && <Footer/>}
    </div>
  )
}
export default App;