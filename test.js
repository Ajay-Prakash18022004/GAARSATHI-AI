import { INITIAL_PROPERTIES } from './frontend/src/utils/properties.js';
console.log(INITIAL_PROPERTIES.slice(0,5).map(p => ({ title: p.title, price: p.price })));
