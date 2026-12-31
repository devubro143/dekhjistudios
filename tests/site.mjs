import test from 'node:test'
import assert from 'node:assert/strict'
const base = process.env.TEST_URL || 'http://127.0.0.1:3000'
for (const path of ['/', '/podcast-clipping', '/ugc-creator-jaipur', '/jaipur-business-stories', '/sitemap.xml','/robots.txt','/showreel.mp4']) {
  test(path,async()=>{
    const result = await fetch(base+path)
    assert.equal(result.status,200)
    if(result.headers.get('content-type').includes('text/html')){
      assert.match(await result.text(), /<h1/)
    }
  })
}
test('WhatsApp package redirect',async()=>{
  const result = await fetch(base+'/contact/whatsapp?service=podcast-clipping',{redirect:'manual'})
  assert.equal(result.status,302)
  const target = new URL(result.headers.get('location'))
  assert.equal(target.hostname,'wa.me')
  assert.match(target.searchParams.get('text'),/podcast clipping/)
})
test('reject invalid enquiry', async()=>{
  const result = await fetch(base+'/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})
  assert.equal(result.status,400)
})

test('WhatsApp brief and direct button use the same destination',async()=>{
  const button = await fetch(base+'/contact/whatsapp?service=ugc-creator-jaipur&plan=Jaipur%20shoot',{redirect:'manual'})
  assert.equal(button.status,302)
  const url = new URL(button.headers.get('location'))
  const res = await fetch(base+'/contact/whatsapp',{method:'POST'})
  assert.equal(res.status,200)
  assert.equal((await res.json()).destination,url.origin+url.pathname)
  assert.match(url.searchParams.get('text'),/Jaipur shoot/)
  const html=await (await fetch(base+'/')).text()
  assert.ok(!html.includes(url.pathname.slice(1)))
})
