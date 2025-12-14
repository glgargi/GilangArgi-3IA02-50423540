const STORAGE_KEY = 'mahasiswa_planner_tasks_v1';

const $ = id => document.getElementById(id);
const read = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
const write = d => localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
const uid = () => Date.now().toString(36);

function render(){
  const data = read();
  $('cardList').innerHTML = '';
  $('totalCount').textContent = data.length;
  $('pendingCount').textContent = data.filter(t=>!t.done).length;

  data.forEach(t=>{
    const el = document.createElement('div');
    el.className = 'task-card';
    el.innerHTML = `
      <div>
        <strong>${t.title}</strong><br>
        <small>${t.course}</small>
      </div>
      <button onclick="toggle('${t.id}')">✔</button>
    `;
    $('cardList').appendChild(el);
  });

  lucide.createIcons();
}

$('addBtn').onclick = () => {
  const title = $('title').value.trim();
  if(!title) return alert('Judul wajib');

  const data = read();
  data.push({
    id:uid(),
    course:$('course').value,
    title,
    due:$('due').value,
    prio:$('prio').value,
    notes:$('notes').value,
    done:false
  });
  write(data);
  render();
};

window.toggle = id => {
  const data = read();
  const t = data.find(x=>x.id===id);
  t.done = !t.done;
  write(data);
  render();
};

render();
