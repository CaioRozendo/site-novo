
let data = JSON.parse(localStorage.getItem('ascensao')) || {xp:0,streak:0,habits:[]};

function save(){
 localStorage.setItem('ascensao',JSON.stringify(data));
 render();
}

function render(){
 document.getElementById('xp').textContent=data.xp;
 document.getElementById('nivel').textContent=Math.floor(data.xp/100)+1;
 document.getElementById('streak').textContent=data.streak;
 const ul=document.getElementById('habitList');
 ul.innerHTML='';
 data.habits.forEach((h,i)=>{
   const li=document.createElement('li');
   li.innerHTML=`${h.name} <button onclick="completeHabit(${i})">Concluir</button>`;
   ul.appendChild(li);
 });
}

function addHabit(){
 const name=document.getElementById('habitInput').value;
 if(!name) return;
 data.habits.push({name});
 document.getElementById('habitInput').value='';
 save();
}

function completeHabit(i){
 data.xp += 10;
 data.streak += 1;
 save();
}

function showTab(id){
 document.querySelectorAll('.tab').forEach(t=>t.style.display='none');
 document.getElementById(id).style.display='block';
}

render();
