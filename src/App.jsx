import React,{useState} from 'react';
import AboutUs from './AboutUs.jsx';
import ProductList from './ProductList.jsx';
import CartItem from './CartItem.jsx';
import './App.css';
export default function App(){
 const [page,setPage]=useState('home');
 const navigate=p=>{setPage(p);window.scrollTo({top:0,behavior:'instant'});};
 return page==='home'?<main className="hero"><div className="hero-inner"><section className="hero-copy"><span className="eyebrow">VIVERO DE INTERIOR</span><h1>Paradise<br/>Nursery</h1><p>La naturaleza empieza en casa.</p><button onClick={()=>navigate('plants')}>Comenzar <span aria-hidden="true">→</span></button></section><AboutUs/></div></main>:<ProductList page={page} navigate={navigate} cart={<CartItem navigate={navigate}/>}/>;
}
