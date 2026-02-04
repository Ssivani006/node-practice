//const sayhi=(name)=>{
//    console.log(`hello ${name}`)
//}
//module.exports=sayhi;

const{readfile,writefile}=require('fs')
const first=readfile('./builtmod/filesystem.txt')
console.log(first)