//const os=require("os")
//const user=os.userInfo()
//console.log(`the system uptime is ${os.uptime()}`)


//const{readFileSync,writeFileSync}=require('fs')
//const first=readFileSync('./builtmod/filesystem.txt','utf8')
//console.log(first)
//writeFileSync('./builtmod/write.txt',`the result is : ${first}`,{flag:'a'})

const{readFile,writeFile}=require('fs')
readFile('./builtmod/write.txt','utf8',(err,res)=>{
    if(err){
        console.log(err)
        return
    }
    const first=res
    readFile('./builtmod/filesystem.txt','utf8',(err,res)=>{
         if(err){
            console.log(err)
            return
        }
        const second=res
    
    writeFile('./builtmod/writing.txt',`here is the result ${first},${second}`,(err)=>{
        if(err){
            console.log(err)
            return
        }
        console.log('done')
    })
    
})
})
console.log('started')
