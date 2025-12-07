function divFrasePartes(frase, maxLen) {
  let res = [], seg = "";
  for (let p of frase.split(" ")) {
    if ((seg + (seg?" ":"") + p).length <= maxLen)
      seg += (seg?" ":"") + p;
    else { 
      res.push(seg);
      seg = p;
    }
  }
  return res;
}


console.log(divFrasePartes("esta baina esta re dificil aiuda profe", 7));