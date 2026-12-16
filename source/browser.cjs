const {chromium}=require('playwright')
module.exports=async cb=>{
 const b=await chromium.launch({args:['--enable-unsafe-swiftshader']})
 try {await cb(b)} finally {await b.close()}
}
