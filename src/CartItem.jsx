import React,{useState} from 'react';
import {useSelector,useDispatch} from 'react-redux';
import {selectItems,selectCount,selectTotal,updateQuantity,removeItem} from './CartSlice.jsx';
import {money} from './products.js';
export default function CartItem({navigate}){
 const items=useSelector(selectItems),count=useSelector(selectCount),total=useSelector(selectTotal),dispatch=useDispatch();
 const [message,setMessage]=useState(false);
 return <main className="cart"><span className="eyebrow">TU SELECCIÓN VERDE</span><h1>Carrito de compras</h1><p>{count} artículos · Total: <strong>{money(total)}</strong></p><div className="cart-layout"><section aria-label="Productos en el carrito">{items.length===0?<p className="empty">Tu carrito está vacío. ¡Descubre nuestras plantas!</p>:items.map(i=><article className="cart-row" key={i.id}><img src={i.thumbnail} alt={i.name}/><div><h2>{i.name}</h2><p>Precio unitario: {money(i.price)}</p><p>Total: <strong>{money(i.quantity*i.price)}</strong></p><div className="quantity"><button aria-label={'Disminuir '+i.name} onClick={()=>dispatch(updateQuantity({id:i.id,quantity:i.quantity-1}))}>−</button><output>{i.quantity}</output><button aria-label={'Aumentar '+i.name} onClick={()=>dispatch(updateQuantity({id:i.id,quantity:i.quantity+1}))}>+</button><button className="delete" onClick={()=>dispatch(removeItem(i.id))}>Eliminar</button></div></div></article>)}</section><aside className="summary"><h2>Resumen</h2><p>Artículos: {count}</p><h3>Total: {money(total)}</h3><button disabled={!count} onClick={()=>setMessage(true)}>Pagar</button>{message&&<p role="status">Próximamente: servicio de pago.</p>}<button className="outline" onClick={()=>navigate('plants')}>Continuar comprando</button></aside></div></main>
}
