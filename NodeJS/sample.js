console.log("Hello World!")

function multiply(a,b){
  console.log(a*b)
  return a*b
}

multiply(8,6)
const os = require('os')
const path = require('path')
// console.log(os.type())
// console.log(os.version())
// console.log(os.freemem())
// console.log(os.cpus())
// console.log(__dirname)
// console.log(__filename)

console.log(path.dirname(__filename))
console.log(path.basename(__filename))
console.log(path.extname("sample.js"))
console.log(path.parse(__filename))

