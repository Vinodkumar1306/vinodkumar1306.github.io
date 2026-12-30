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
document.querySelectorAll('#work button').forEach((b,i)=>b.onclick=()=>{let [t,d,desc,tech,problem,focus,flow]=p.projects[i];show(`<small>${d}</small><h2>${t}</h2><div class="flow">${flow.split('|').map(x=>'<b>'+x+'</b>').join(' → ')}</div><p>${problem}</p><h3>My contribution</h3><p>${focus}</p><span>${tech}</span>`)})
$('#roles').innerHTML=p.roles.map(([dates,org,role,desc])=>`<div class="row"><span>${dates}</span><div><h3>${org}</h3><strong>${role}</strong><p>${desc}</p></div></div>`).join('')
$('#edu').textContent=p.education
$('#tools').innerHTML=p.skills.map(([t,d])=>`<div class="box"><h3>${t}</h3><p>${d}</p></div>`).join('')
function gallery(all){
$('#gallery').innerHTML=p.credentials.slice(0,all?undefined:6).map(([issuer,title,file])=>`<button class="card"><img loading="lazy" src="images/${file}" alt=""><small>${issuer}</small><h3>${title}</h3><span>View credential ↗</span></button>`).join('')
document.querySelectorAll('#gallery button').forEach((b,i)=>b.onclick=()=>{let [issuer,title,file,full]=p.credentials[i];show(`<small>${issuer}</small><h2>${title}</h2><img src="images/${full||file}" alt="${title}">`)})
$('#more').textContent=all?'Show fewer':'Show all '+p.credentials.length+' entries ↓'
$('#more').onclick=()=>{gallery(!all);if(all)$('#credentials').scrollIntoView()}
}gallery(false)

$('#highlights').innerHTML=p.highlights.map(([a,b])=>'<div><strong>'+a+'</strong><div>'+b+'</div></div>').join('')
