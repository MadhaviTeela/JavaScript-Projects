const fs = require("fs")

fs.readFile("demo.txt", "utf8", (err, data) => {
  if (err) {
    console.log(err)
  }
  console.log(data)
})

//creating file
// fs.writeFile("example.html","utf8",(err)=>{ 
//   if(err){
//     console.log(err)
//   }
//   console.log('File created Successfully')
// }) 

// const content = "I am creating Dynamic content"
// fs.writeFile("example.html", content, (err) => {
//   if (err) {
//     console.log(err)
//   }
//   else {
//     console.log("File content is written succesfully");
//   }
// })
// fs.rename("example.html", "renamed.js", (err) => {
//   if (err) {
//     console.log(err)
//   }
//   else {
//     console.log("File name modified succesfully");
//   }
// })

fs.unlink("renamed.js", (err) => {
  if (err) {
    console.log(err)
  }
  else{
    console.log("File Deleted Successfully")
  }
})