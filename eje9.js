function existeSuma(lista, suma) {
  if (suma === 0) return true;
  if (!lista.length) return false;
  return existeSuma(lista.slice(1), suma - lista[0]) || existeSuma(lista.slice(1), suma);
}

console.log(existeSuma([5,3,3,4,6], 21));  
console.log(existeSuma([1,4,2,5,7], 19)); 
console.log(existeSuma([5], 5));