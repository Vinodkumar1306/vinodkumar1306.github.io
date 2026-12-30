const $=s=>document.querySelector(s),p=profile
for(const key of ['role','bio','location']) $('#'+key).textContent=p[key]
$('h1').innerHTML=p.name.split(' ').map((x,i)=>i===2?'<br><span>'+x:x).join(' ')+'</span>'
for(const k of ['github','linkedin']) document.querySelectorAll('.'+k).forEach(a=>a.href=p[k])
$('#theme').onclick=()=>$('#theme').textContent=document.body.classList.toggle('light')?'☾':'☼'
const modal = $('dialog')
function show(html) {
  const article = modal.querySelector('article')
  article.innerHTML = html
  modal.setAttribute('aria-label', article.querySelector('h2').textContent)
  modal.showModal()
  modal.scrollTop = 0
}
$('#close').onclick = () => modal.close()
modal.onclick = event => {
  if (event.target !== modal) return
  const rect = modal.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) modal.close()
}
const paths=['M28 68H84Q100 68 100 52V39Q100 23 116 23H188Q204 23 204 39V54Q204 70 220 70H278','M25 24H80L124 48H184L228 24H275M25 72H80L124 48H184L228 72H275','M35 48L112 19L192 77L267 48L192 19L112 77Z']
$('#work').innerHTML=p.projects.map(([title,domain,desc],i)=>`<button class="card"><svg viewBox="0 0 300 96" aria-hidden="true"><path d="${paths[i]}" stroke="var(--accent)" stroke-width="2" fill="none"/>${[[[28,68],[100,48],[150,23],[204,48],[278,70]],[[25,24],[25,72],[153,48],[275,24],[275,72]],[[35,48],[112,19],[112,77],[192,19],[192,77],[267,48]]][i].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" stroke="var(--accent)" fill="var(--panel)"/><circle cx="${x}" cy="${y}" r="4" fill="var(--accent)"/>`).join('')}</svg><small>${domain}</small><h3>${title}</h3><p>${desc}</p><span>View case study ↗</span></button>`).join('')
function drawDelivery(index) {
  const [name, steps] = p.deliveryViews[index]
  document.querySelectorAll('.switches button').forEach((b,i)=>b.setAttribute('aria-pressed', i===index))
  if(index===0){ $('#diagram').innerHTML = '<div class="architecture" role="group" aria-label="End-to-end architecture">'+steps.map(([title,detail],i)=>`<div><strong>${title}</strong><div>${detail}</div></div>`).join('')+'</div>'; return }
  $('#diagram').innerHTML = '<ol aria-label="'+name+'">'+steps.map(([title,detail])=>
    `<li><strong>${title}</strong><div>${detail}</div></li>`).join('')+'</ol>'
}
function migrationPanel(){
  return '<div class="switches migration" role="group" aria-label="Migration toolkit views">'+Object.keys(p.migration).map(k=>'<button type="button">'+k+'</button>').join('')+'</div><div id="diagram" aria-live="polite"></div>'
}
function drawMigration(index){
  const [name,items]=Object.entries(p.migration)[index]
  document.querySelectorAll('.migration button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',i===index)
    b.onclick=()=>drawMigration(i)
  })
  let html=''
  if(index===0){
    html='<div class="architecture" aria-label="Import path" role="group">'+items.map(([label,note])=>`<div><strong>${label}</strong><div>${note}</div></div>`).join('')+'</div><div class="gateway"><strong>API access</strong> Azure Front Door → Azure API Management</div>'
  }else if(index===1){
    html='<h4>Import · WMS → MAWM</h4><ol>'+items.map(([title,text])=>`<li><strong>${title}</strong><div>${text}</div></li>`).join('')+'</ol><h4>Export · From MAWM</h4><div class="flow"><b>MAWM API</b> → <b>Export job</b> → <b>Exported records</b></div><p>Run a separate export job to retrieve target data. Track both job types in the migration console.</p>'
  }else{
    html='<h4>26 toolkit capabilities</h4><div class="scope">'+items.map(([title,features])=>`<div><strong>${title}</strong><div>${features.join(' · ')}</div></div>`).join('')+'</div>'
  }
  $('#diagram').innerHTML=html
}

function openStudy(i) {
  const [title,domain,desc,tech,overview,work,flow]=p.projects[i]
  const ref=p.contextLinks[i]
  const diagram=i===1 ? migrationPanel() : i===0 ? `<div class="switches" role="group" aria-label="Select a delivery workflow">${p.deliveryViews.map(([label])=>'<button type="button">'+label+'</button>').join('')}</div><div id="diagram" aria-live="polite"></div>` :
    `<div class="flow">${flow.split('|').map(x=>'<b>'+x+'</b>').join(' → ')}</div>`
  show(`<small>${domain}</small><h2>${title}</h2><p>${desc}</p>${diagram}<p>${overview}</p><h3>My contribution</h3><p>${work}</p><span>${tech}</span>${ref?'<footer>Background reading · <a target="_blank" rel="noopener noreferrer" href="'+ref[1]+'">'+ref[0]+' ↗</a></footer>':''}`)
  if(i===1) drawMigration(0)
  if(i===0){
    document.querySelectorAll('.switches button').forEach((b,n)=>b.onclick=()=>drawDelivery(n))
    drawDelivery(0)
  }
}
document.querySelectorAll('#work button').forEach((b,i)=>b.onclick=()=>openStudy(i))
$('#roles').innerHTML=p.companies.map(([company,period,ids])=>
  `<details class="employer"><summary><img class="orgLogo" alt="" src="images/${p.logos[company]}"><strong>${company}</strong><time>${period}</time><span>${ids.length>1?ids.length+' roles':p.roles[ids[0]][2]}</span></summary>
  <div class="career">${ids.map(id=>{
    const [dates,,role,detail]=p.roles[id]
    return `<div class="position"><h3>${role}</h3><time>${dates}</time><p>${detail}</p></div>`
  }).join('')}</div></details>`).join('')

const ed=p.education
$('#edu').innerHTML=`<h2>Education</h2><div class="box degree"><time>${ed.period}</time><h3>${ed.degree}</h3><p>${ed.subject}</p><div class="schools"><div><img src="images/mits.png" alt=""><div><small>College</small><strong>${ed.college}</strong></div></div><div><img src="images/jntua.webp" alt=""><div><small>Affiliating university</small><strong>${ed.university}</strong></div></div></div></div>`
$('#tools').innerHTML=p.skills.map(([t,d])=>`<div class="box"><h3>${t}</h3><ul>${d.split(', ').map(skill=>'<li>'+skill+'</li>').join('')}</ul></div>`).join('')
const issuers=['Anthropic','AWS','IBM','Google Cloud','HackerRank','NPTEL']
const aiGroup='AI & Machine Learning'
const idOf=file=>file.replace(/\.[^.]+$/,'')
function verify(id,title){
  const url=p.verification[id]
  if(!url) return ''
  const label=url.startsWith('https://www.credly.com/')?'Verify on Credly':'Verify credential'
  return `<a class="verify" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="${label} — ${title}">${label} ↗</a>`
}
const seen=new Set()
const uniqueCredentials=[...p.credentials,...p.linkOnly].filter(([issuer,title,file])=>{
  const keys=[idOf(file),p.verification[idOf(file)],(issuer+' '+title).toLowerCase().trim()].filter(Boolean)
  if(keys.some(key=>seen.has(key))) return false
  keys.forEach(key=>seen.add(key))
  return true
})
for(const key of [aiGroup,...issuers,'Other credentials']){
  const entries=uniqueCredentials.filter(([name,,file])=>{
    if(name==='Anthropic') return key==='Anthropic'
    if(p.ai.includes(idOf(file))) return key===aiGroup
    return key===(issuers.includes(name)?name:'Other credentials')
  })
  if(!entries.length) continue
  const group=document.createElement('details')
  group.className='employer issuer'
  group.open=key===aiGroup
  group.innerHTML=`<summary><strong>${key==='AWS'?'Amazon Web Services (AWS)':key}</strong><span>${entries.length} ${entries.length===1?'credential':'credentials'}</span></summary><div class="grid"></div>`
  for(const [issuer,title,file,full] of entries){
    const id=idOf(file),link=verify(id,title)
    if(!file.includes('.')){
      group.insertAdjacentHTML('beforeend',`<div class="externalBadge"><div><small>${issuer}</small><strong>${title}</strong></div>${link}</div>`)
      continue
    }
    const entry=document.createElement('div')
    entry.className='credential'
    const b=document.createElement('button')
    b.className='card'
    b.innerHTML=`<img loading="lazy" src="images/${file}" alt=""><small>${issuer}</small><h3>${title}</h3><span>View credential ↗</span>`
    b.onclick=()=>show(`<small>${issuer}</small><h2>${title}</h2><img src="images/${full||file}" alt="${title}">${link}`)
    entry.append(b);entry.insertAdjacentHTML('beforeend',link);group.querySelector('.grid').append(entry)
  }
  $('#gallery').append(group)
}
for(const paper of p.publications){
  const el=document.createElement('div')
  el.className='box paper'
  el.innerHTML=`<span>${paper.issue}</span><h3>${paper.title}</h3><strong>${paper.author}</strong><em>${paper.journal}</em><p>${paper.summary}</p><div class="actions"><a class="primary" href="${paper.url}" target="_blank" rel="noopener noreferrer">Read paper (PDF) ↗</a><button class="outline">View certificate</button></div>`
  el.querySelector('button').onclick=()=>show(`<small>IJNRD</small><h2>Publication certificate</h2><img src="images/${paper.certificate}" alt="${paper.title}">`)
  $('#papers').append(el)
}

$('#highlights').innerHTML=p.highlights.map(([a,b])=>'<div><strong>'+a+'</strong><div>'+b+'</div></div>').join('')

const cover = $('#cover')
if(p.cover){
  cover.onload=()=>cover.hidden=false
  cover.src=p.cover
}
function selectProjectLink(){
  const link=$('.projectLink')
  if(location.hash==='#projects') link.setAttribute('aria-current','location')
  else link.removeAttribute('aria-current')
}
window.addEventListener('hashchange',selectProjectLink)
selectProjectLink()

function contactLink(label,value,href){
  const link=document.createElement('a')
  link.href=href
  const heading=document.createElement('small')
  heading.textContent=label
  link.append(heading,document.createTextNode(value))
  $('#direct').append(link)
}
contactLink('Email',p.contact.email,'mailto:'+p.contact.email)
p.contact.phones.forEach((phone,i)=>contactLink(i?'Alternate phone':'Phone',phone,'tel:'+phone.replace(/[^+0-9]/g,'')))

function startAnalytics(id) {
  if (location.origin !== 'https://vinodkumar1306.github.io' ||
      !['/', '/index.html'].includes(location.pathname) ||
      !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id) ||
      document.querySelector('script[data-website-id]')) return
  const script = document.createElement('script')
  script.src = 'https://cloud.umami.is/script.js'
  script.dataset.websiteId = id
  script.dataset.excludeSearch = 'true'
  script.dataset.excludeHash = 'true'
  script.defer = true
  document.head.appendChild(script)
}
startAnalytics(p.umamiWebsiteId)
const shop=p.shop
const external=(url,label)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`
$('#shop').innerHTML=`<div class="shopHead"><div><small>Node.js · Express · JavaScript</small><h3>${shop.name}</h3><p>${shop.intro}</p><div class="actions">${external(shop.repo,'GitHub repository')}${external(shop.challenge,'Coding challenge')}</div></div>
<button id="shopZoom"><img src="${shop.image}" alt="ShopLedger product catalogue and checkout with sample data"><span>Enlarge dashboard · main branch ↗</span></button></div>
<h3>How an order is processed</h3><div class="orderFlow" aria-label="Order data flow">${[['Checkout','Items and payment'],['Express API','Order request'],['Business rules','Pricing, GST and stock'],['JSON store','Orders and balances']].map(([label,detail])=>`<div><strong>${label}</strong><br>${detail}</div>`).join('')}</div>
<p>Saved orders feed the printable invoice and sales reports. Cancelling a credit order restores stock and reverses the customer’s debit.</p>
<h3>My pull requests</h3><p>All 22 tests passed locally across three separate branches. The dashboard above shows the original app before these changes.</p>
<div class="grid">${shop.changes.map(([title,body,n,test],i)=>`<div class="box"><small>PR #${i+1} · ${n} tests</small><h3>${title}</h3><p>${body}</p><div class="actions">${external(shop.repo+'/pull/'+(i+1),'View PR')}${external(shop.repo+'/blob/'+['460144dd6f50138bd2aa4c327e4efa5d1d102d5c','8a9c0cae949b9f9c016fc89c5d466c582c4917ed','0d2297c4a6b2af935b3d08d3c6a2330a252c565b'][i]+'/test/'+test+'.test.js','Tests')}</div></div>`).join('')}</div>`
$('#shopZoom').onclick=()=>show(`<small>Sample data · main branch</small><h2>ShopLedger</h2><img src="${shop.image}" alt="ShopLedger billing screen">${external(shop.image,'Open full-size screenshot')}`)
