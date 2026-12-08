import React from 'react';
import {useDispatch,useSelector} from 'react-redux';
import {addItem,selectItems,selectCount} from './CartSlice.jsx';
import {categories,money} from './products.js';
export default function ProductList({page,navigate,cart}){
 const dispatch=useDispatch(),items=useSelector(selectItems),count=useSelector(selectCount);
 return <><header className="nav"><button className="brand" onClick={()=>navigate('home')}>❋ Paradise Nursery</button><nav aria-label="Navegación principal"><button onClick={()=>navigate('home')}>Inicio</button><button aria-current={page==='plants'?'page':undefined} onClick={()=>navigate('plants')}>Plantas</button><button aria-current={page==='cart'?'page':undefined} onClick={()=>navigate('cart')} aria-label={'Carrito, '+count+' artículos'}>🛒 Carrito <span className="count">{count}</span></button></nav></header>{page==='cart'?cart:<main className="catalog"><div className="intro"><span className="eyebrow">COLECCIÓN BOTÁNICA</span><h1>Encuentra tu planta ideal</h1><p>18 especies para llenar de vida cada rincón.</p></div>{categories.map(category=><section key={category.name}><h2>{category.name}</h2><div className="plants">{category.plants.map(p=>{const added=items.some(i=>i.id===p.id);return <article className="plant" key={p.id}><img src={p.thumbnail} alt={p.name}/><div className="plant-info"><h3>{p.name}</h3><p>{money(p.price)}</p><button disabled={added} onClick={()=>dispatch(addItem(p))}>{added?'✓ Agregado':'Agregar al carrito'}</button></div></article>})}</div></section>)}</main>}</>;
}
