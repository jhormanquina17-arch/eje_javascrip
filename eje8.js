function toArray(obj) {
  return Object.entries(obj);
}
let objeto = {pan:40, vino: 20, aceite: 19};
let precios = toArray(objeto);
console.log(precios);