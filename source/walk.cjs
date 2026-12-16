const {spawn}=require('child_process')
require('./browser.cjs')(async b=>{
 const page=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:.8})
 page.on('pageerror',e=>console.log(e.message.slice(0,150)))
 await page.goto('file://'+process.cwd()+'/index.html')
 await page.waitForFunction(()=>ready)
 await page.evaluate(()=>{manual=true;measure();measureChapters();engine.resize(px,py,.8,false);document.head.insertAdjacentHTML('beforeend','<style>*{transition:none!important;animation:none!important}</style>');t=0;intro=0})
 const out=spawn(process.env.ENCODER||'ffmpeg',['-loglevel','error','-y','-f','image2pipe','-vcodec','mjpeg','-r','24','-i','-','-vcodec','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-movflags','+faststart',process.argv[2]||'walkthrough.mp4'],{stdio:['pipe','ignore','inherit']})
 for(let i=0;i<24*26;i++){
 await page.evaluate(i=>{
  manual=false;last=i*1000/24+50;intro=Math.min(5.4,i/24*1.35);dirty=true
  // One native scroll from the top of the page to the end of the footer.
  // Ease in at the belt and out at dispatch, without skipping any chapters.
  const duration=19.8, easeTime=1.38
  const x=clip((i/24-4.52)/duration)*duration
  const d=x<easeTime?x*x/(2*easeTime):x>duration-easeTime?duration-easeTime-(duration-x)**2/(2*easeTime):x-easeTime/2
  const limit=document.documentElement.scrollHeight-innerHeight
  window.scrollTo(0,Math.round(limit*d/(duration-easeTime)))
  drawJourney(last+1000/24)
  manual=true
 },i)
 const jpg=await page.screenshot({type:'jpeg',quality:91})
 if(!out.stdin.write(jpg))await new Promise(res=>out.stdin.once('drain',res))
 if(i%60===0)console.log(i)
 }
 out.stdin.end();const code=await new Promise(res=>out.on('exit',res));if(code)throw Error('Video encode failed')
})
