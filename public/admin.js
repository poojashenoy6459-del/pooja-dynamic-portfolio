const logoutButton = document.querySelector('#logoutButton');
(async () => {
  const response = await fetch('/api/auth/me', { credentials: 'same-origin' });
  const result = await response.json();
  if (!result.authenticated) window.location.replace('/login.html');
})();
if (logoutButton) logoutButton.addEventListener('click', async () => {
  await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
  window.location.replace('/login.html');
});
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function request(path,method='GET',body){const r=await fetch('/api/'+path,{method,credentials:'same-origin',headers:body?{'Content-Type':'application/json'}:{},body:body?JSON.stringify(body):undefined});if(!r.ok){let e={};try{e=await r.json()}catch{}throw Error(e.error||'Request failed')}return r.status===204?null:r.json()}
function notice(t){$('#notice').textContent=t;setTimeout(()=>$('#notice').textContent='',4000)}
async function load(){const p=await request('profile');const f=$('#profileForm');for(const k of Object.keys(p))if(f.elements[k])f.elements[k].value=p[k];
const projects=await request('projects');$('#adminProjects').innerHTML=projects.map(x=>`<div class="admin-item"><div><strong>${esc(x.title)}</strong><p>${esc(x.status)} · ${esc((x.tech||[]).join(', '))}</p></div><div><button class="btn ghost" onclick="editProject(${x.id})">Edit</button><button class="btn danger" onclick="delProject(${x.id})">Delete</button></div></div>`).join('');
const skills=await request('skills');$('#adminSkills').innerHTML=skills.map(x=>`<div class="admin-item"><div><strong>${esc(x.name)}</strong><p>${esc(x.category)}</p></div><div><button class="btn ghost" onclick="editSkill(${x.id})">Edit</button><button class="btn danger" onclick="delSkill(${x.id})">Delete</button></div></div>`).join('');
const achievements=await request('achievements');$('#adminAchievements').innerHTML=achievements.map(x=>`<div class="admin-item"><div><strong>${esc(x.title)}</strong><p>${esc(x.description)}</p></div><button class="btn danger" onclick="delAchievement(${x.id})">Delete</button></div>`).join('')}
$('#profileForm').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));try{await request('profile','PUT',data);notice('Profile saved.');}catch(x){notice(x.message)}});
$('#projectForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,data=Object.fromEntries(new FormData(f));data.tech=data.tech.split(',').map(x=>x.trim()).filter(Boolean);try{if(data.id)await request('projects/'+data.id,'PUT',data);else await request('projects','POST',data);f.reset();f.elements.id.value='';await load();notice('Project saved.')}catch(x){notice(x.message)}});
$('#cancelEdit').onclick=()=>{$('#projectForm').reset();$('#projectForm').elements.id.value=''};
$('#skillForm').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));try{if(d.id)await request('skills/'+d.id,'PUT',d);else await request('skills','POST',d);f.reset();f.elements.id.value='';await load();notice('Skill saved.')}catch(x){notice(x.message)}});
$('#achievementForm').addEventListener('submit',async e=>{e.preventDefault();try{await request('achievements','POST',Object.fromEntries(new FormData(e.target)));e.target.reset();await load();notice('Achievement added.')}catch(x){notice(x.message)}});
window.editProject=async id=>{const x=(await request('projects')).find(x=>x.id===id),f=$('#projectForm');f.elements.id.value=x.id;f.elements.title.value=x.title;f.elements.description.value=x.description;f.elements.tech.value=(x.tech||[]).join(', ');f.elements.status.value=x.status;f.scrollIntoView({behavior:'smooth'})};
window.delProject=async id=>{if(confirm('Delete this project?')){try{await request('projects/'+id,'DELETE');await load();notice('Project deleted.')}catch(e){notice(e.message)}}};
window.editSkill=async id=>{const x=(await request('skills')).find(x=>x.id===id),f=$('#skillForm');f.elements.id.value=x.id;f.elements.name.value=x.name;f.elements.category.value=x.category;f.scrollIntoView({behavior:'smooth'})};
window.delSkill=async id=>{if(confirm('Delete this skill?')){try{await request('skills/'+id,'DELETE');await load();notice('Skill deleted.')}catch(e){notice(e.message)}}};
window.delAchievement=async id=>{if(confirm('Delete this achievement?')){try{await request('achievements/'+id,'DELETE');await load();notice('Achievement deleted.')}catch(e){notice(e.message)}}};load().catch(e=>notice(e.message));
