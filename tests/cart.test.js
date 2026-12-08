import {test} from 'node:test';
import assert from 'node:assert/strict';
import {configureStore} from '@reduxjs/toolkit';
import {createServer} from 'vite';
test('Redux cart adds, increments, decreases, removes and computes totals',async()=>{
 const vite=await createServer({server:{middlewareMode:true},appType:'custom'});
 try{
  const m=await vite.ssrLoadModule('/src/CartSlice.jsx');
  const store=configureStore({reducer:{cart:m.default}});
  const product={id:1,name:'Monstera',price:24,thumbnail:'plant.svg'};
  store.dispatch(m.addItem(product));
  assert.equal(m.selectCount(store.getState()),1);
  assert.equal(m.selectTotal(store.getState()),24);
  store.dispatch(m.updateQuantity({id:1,quantity:3}));
  assert.equal(m.selectCount(store.getState()),3);
  assert.equal(m.selectTotal(store.getState()),72);
  store.dispatch(m.updateQuantity({id:1,quantity:2}));
  assert.equal(m.selectTotal(store.getState()),48);
  store.dispatch(m.removeItem(1));
  assert.equal(m.selectCount(store.getState()),0);
  store.dispatch(m.addItem(product));
  store.dispatch(m.updateQuantity({id:1,quantity:0}));
  assert.equal(m.selectItems(store.getState()).length,0);
  const {categories}=await vite.ssrLoadModule('/src/products.js');
  assert.equal(categories.length,3);
  assert.ok(categories.every(c=>c.plants.length===6));
  assert.equal(new Set(categories.flatMap(c=>c.plants.map(p=>p.id))).size,18);
 }finally{await vite.close();}
});
