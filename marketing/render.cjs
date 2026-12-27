const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const {join}=require('node:path')
const assert=require('node:assert/strict')
;(async()=>{
  const b=await chromium.launch({channel:'chrome'})
  try{
    const page=await b.newPage({viewport:{width:1080,height:1440},deviceScaleFactor:1.5})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('requestfailed',r=>errors.push(r.url()))
    await page.goto(pathToFileURL(join(__dirname,'wechat.html')).href)
    await page.evaluate(()=>document.fonts.ready)
    const gap=await page.evaluate(()=>document.querySelector('footer').offsetTop-document.querySelector('.team').getBoundingClientRect().bottom)
    console.log('Space above footer',gap)
    assert.deepEqual(errors,[])
    await page.screenshot({path:join(__dirname,'Mastery-WeChat.png')})
    await page.screenshot({path:join(__dirname,'Mastery-WeChat.jpg'),quality:96})
    assert(gap>=25,'Check poster spacing')
  }finally{await b.close()}
})()
