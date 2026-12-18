const STORAGE_KEY = 'aksum_students_v1';
const sampleRecords = [{'studentId': 'AXU-001', 'name': 'Rahel Haile', 'department': 'Information Systems', 'year': '3rd Year', 'status': 'Active'}, {'studentId': 'AXU-002', 'name': 'Hana Tadesse', 'department': 'Computer Science', 'year': '2nd Year', 'status': 'Active'}, {'studentId': 'AXU-003', 'name': 'Daniel Kebede', 'department': 'Information Systems', 'year': '4th Year', 'status': 'Active'}];
let records = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null') || sampleRecords;
const body = document.getElementById('record-body');
const search = document.getElementById('search');
const form = document.getElementById('record-form');
const isTime = STORAGE_KEY.includes('tasks');
const isDorm = STORAGE_KEY.includes('dorm');
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(records));render();}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function render(){
 const q=search.value.toLowerCase();
 const filtered=records.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q));
 body.innerHTML=filtered.map((r)=>{const i=records.indexOf(r);let vals;
 if(isTime) vals=[r.title,r.category,r.dueDate,r.priority,`<span class="status">${r.status}</span>`];
 else if(isDorm) vals=[r.studentId,r.name,r.room,r.block,`<span class="status">${r.status}</span>`];
 else vals=[r.studentId,r.name,r.department,r.year,`<span class="status">${r.status}</span>`];
 return `<tr>${vals.map(v=>`<td>${v}</td>`).join('')}<td>${isTime&&r.status!=='Completed'?`<button class="complete" data-complete="${i}">Done</button> `:''}<button class="delete" data-delete="${i}">Delete</button></td></tr>`;
 }).join('');
 document.getElementById('empty').hidden=filtered.length>0;
 document.getElementById('record-count').textContent=records.length+' records';
 const active=records.filter(r=>r.status==='Active'||r.status==='Allocated').length;
 const set=(k,v)=>{const el=document.getElementById('stat-'+k);if(el)el.textContent=v;};
 if(isTime){const done=records.filter(r=>r.status==='Completed').length;set('total',records.length);set('completed',done);set('pending',records.length-done);set('overdue',records.filter(r=>r.status!=='Completed'&&r.dueDate&&r.dueDate<new Date().toISOString().slice(0,10)).length);}
 else if(isDorm){set('residents',records.length);set('rooms',new Set(records.map(r=>r.room)).size);set('occupied',new Set(records.map(r=>r.room)).size);set('available','—');}
 else{set('students',records.length);set('active',active);set('departments',new Set(records.map(r=>r.department)).size);set('new',records.length);}
}
form.addEventListener('submit',e=>{e.preventDefault();const data=Object.fromEntries(new FormData(form).entries());
 if(isTime) data.status='Pending'; else data.status=isDorm?'Allocated':'Active';
 if(records.some(r=>isDorm?r.studentId.toLowerCase()===data.studentId.toLowerCase():isTime?r.title.toLowerCase()===data.title.toLowerCase():r.studentId.toLowerCase()===data.studentId.toLowerCase())){alert('A record with this ID or title already exists.');return;}
 records.unshift(data);save();form.reset();
});
search.addEventListener('input',render);
body.addEventListener('click',e=>{const del=e.target.closest('[data-delete]');const done=e.target.closest('[data-complete]');if(del){records.splice(Number(del.dataset.delete),1);save();}if(done){records[Number(done.dataset.complete)].status='Completed';save();}});
render();
