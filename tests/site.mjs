import test from 'node:test'
import assert from 'node:assert/strict'
const base = process.env.TEST_URL || 'http://127.0.0.1:3000'
for (const path of ['/', '/pricing', '/about', '/podcast-clipping', '/ugc-creator-jaipur', '/jaipur-business-stories', '/sitemap.xml','/robots.txt','/showreel.mp4']) {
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
test('Content Studio WhatsApp redirect',async()=>{
  const result = await fetch(base+'/contact/whatsapp?service=content-studio',{redirect:'manual'})
  assert.equal(result.status,302)
  const target = new URL(result.headers.get('location'))
  assert.equal(target.hostname,'wa.me')
  assert.match(target.searchParams.get('text'),/Content Studio/)
})
test('reject invalid enquiry', async()=>{
  const result = await fetch(base+'/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})
  assert.equal(result.status,400)
})
