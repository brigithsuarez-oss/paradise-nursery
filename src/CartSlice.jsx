import {createSlice} from '@reduxjs/toolkit';
const cartSlice=createSlice({
 name:'cart',initialState:{items:[]},
 reducers:{
  addItem(state,action){
   const p=action.payload;
   const existing=state.items.find(i=>i.id===p.id);
   if(existing) existing.quantity+=1;
   else state.items.push({...p,quantity:1});
  },
  removeItem(state,action){state.items=state.items.filter(i=>i.id!==action.payload);},
  updateQuantity(state,action){
   const {id,quantity}=action.payload;
   if(!Number.isInteger(quantity)||quantity<0)return;
   if(quantity===0)state.items=state.items.filter(i=>i.id!==id);
   else {const item=state.items.find(i=>i.id===id);if(item)item.quantity=quantity;}
  }
 }
});
export const {addItem,removeItem,updateQuantity}=cartSlice.actions;
export const selectItems=s=>s.cart.items;
export const selectCount=s=>s.cart.items.reduce((n,i)=>n+i.quantity,0);
export const selectTotal=s=>s.cart.items.reduce((n,i)=>n+i.quantity*i.price,0);
export default cartSlice.reducer;
