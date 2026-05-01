/* Asynchronous means that can execute multiple things at a time and you don't have to finish executing the current thing in order to move to next one*/
console.log('Hello');
setTimeout(()=>{
  console.log('setTimeout function');
  calculate();
},1000); /*Asynchronous*/

// calculate(); /*synchronous*/
console.log('JS Course');
console.log('JS Course');
console.log('JS Course');



function calculate(){
  let s = 0;
  for(let i = 0 ; i < 100 ; i++){
    s += i;
  }
  console.log('Math result : ',s);
}