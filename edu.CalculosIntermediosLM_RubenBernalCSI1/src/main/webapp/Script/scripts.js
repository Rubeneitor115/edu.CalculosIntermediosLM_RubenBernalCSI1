/**
 * Rubén Bernal Ramos, CSI1
 */

const numInput = document.getElementById('num');
const calcBtn = document.getElementById('calc');
const clearBtn = document.getElementById('clear');
const result = document.getElementById('result');
const meta = document.getElementById('meta');

function esPrimo(n){
  const a = Math.abs(n);
  if(a < 2) return false;
  if(a % 2 === 0) return a === 2;
  const limite = Math.floor(Math.sqrt(a));
  for(let i=3;i<=limite;i+=2) if(a % i === 0) return false;
  return true;
}

function factores(n){
  const a = Math.abs(n);
  if(a === 0) return ['Todos los enteros (0 tiene infinitos divisores)'];
  const res = new Set();
  const limite = Math.floor(Math.sqrt(a));
  for(let i=1;i<=limite;i++){
    if(a % i === 0){
      res.add(i);
      res.add(a / i);
    }
  }
  const arr = Array.from(res).sort((x,y)=>x-y);
  const negatives = arr.map(v => -v).reverse();
  return negatives.concat(arr);
}

function multiplos(n, count=10){
  const arr = [];
  for(let i=1;i<=count;i++) arr.push(n * i);
  return arr;
}

function renderFactors(n){
  const content = document.createElement('div');
  const a = Math.abs(n);
  if(a === 0){
    content.innerHTML = '<div class="badge composite">Número 0 — divisores infinitos</div><p class="muted">0 es divisible entre todos los enteros (excepto 0).</p>';
    return content;
  }
  if(esPrimo(n)){
    content.innerHTML = `<div style="display:flex;gap:10px;align-items:center"><span class="badge prime">PRIMO</span><div class="muted">${n} es primo — sus únicos factores absolutos son 1 y ${a}.</div></div>`;
    const ul = document.createElement('ul'); ul.className = 'factors';
    ['-'+a, -1, 1, a].forEach(f=>{const li=document.createElement('li'); li.textContent = f; ul.appendChild(li)});
    content.appendChild(ul);
    return content;
  }
  content.innerHTML = `<div style="display:flex;gap:10px;align-items:center"><span class="badge composite">COMPUESTO</span><div class="muted">Factores de |${n}| = ${a} (incluye negativos)</div></div>`;
  const facs = factores(n);
  const ul = document.createElement('ul'); ul.className = 'factors';
  facs.forEach(f=>{const li=document.createElement('li'); li.textContent = f; ul.appendChild(li)});
  content.appendChild(ul);
  return content;
}

function renderMultiples(n){
  const content = document.createElement('div');
  const arr = multiplos(n, 10);
  content.innerHTML = `<div style="display:flex;gap:10px;align-items:center"><span class="badge" style="background:rgba(6,182,212,0.06);color:var(--accent);border:1px solid rgba(6,182,212,0.08)">TABLA</span><div class="muted">Primeros 10 múltiplos de ${n}</div></div>`;
  const table = document.createElement('table');
  const thead = document.createElement('thead'); thead.innerHTML = '<tr><th>#</th><th>Operación</th><th>Resultado</th></tr>';
  const tbody = document.createElement('tbody');
  arr.forEach((v,i)=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${i+1}</td><td>${n} × ${i+1}</td><td>${v}</td>`;
    tbody.appendChild(tr);
  });
  table.appendChild(thead); table.appendChild(tbody);
  content.appendChild(table);
  return content;
}

function mostrar(){
  const val = numInput.value;
  if(val === ''){ meta.textContent = 'Introduce un número primero.'; result.innerHTML = ''; return }
  const parsed = Number(val);
  if(!Number.isFinite(parsed) || !Number.isInteger(parsed)){
    meta.textContent = 'Introduce un entero válido.'; result.innerHTML = ''; return
  }
  const mode = document.querySelector('input[name=mode]:checked').value;
  result.innerHTML = '';
  meta.textContent = `Resultado para ${parsed}`;
  if(mode === 'factors'){
    result.appendChild(renderFactors(parsed));
  } else {
    result.appendChild(renderMultiples(parsed));
  }
}

calcBtn.addEventListener('click', mostrar);
numInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') mostrar(); });
clearBtn.addEventListener('click', ()=>{ numInput.value=''; result.innerHTML=''; meta.textContent='Ningún cálculo realizado aún.'; });
