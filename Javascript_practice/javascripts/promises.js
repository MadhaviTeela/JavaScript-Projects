// const p1 = Promise.resolve('Like');
// const p2 = Promise.reject('Rejected');
// const p3 = 100;
// const p4 = new Promise((resolve,reject)=>{
//   setTimeout(resolve,1000,'Subscribe');
// });

// Promise.all([p1,p3,p4])
// .then((value) => console.log(value));
// Promise.race([p1,p3,p4])
// .then((value)=> console.log(value));
// Promise.allSettled([p1,p3,p4])
// .then((value)=> console.log(value));
// Promise.any([p1,p3,p4])
// .then((value)=> console.log(value));

/* Real life Example */
fetch('https://api.github.com/users')
.then((response) => response.json())
.then((result) => console.log(result));
