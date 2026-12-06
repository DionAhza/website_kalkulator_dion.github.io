(()=>{
const $=s=>document.querySelector(s),R=document.documentElement;
/* tema */
const sw=$('#tema');
const dark=()=>R.dataset.theme?R.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
sw.setAttribute('aria-pressed',dark());
sw.onclick=()=>{const t=dark()?'light':'dark';R.dataset.theme=t;sw.setAttribute('aria-pressed',t==='dark');try{localStorage.setItem('tema',t)}catch(e){}};
/* kalkulator */
const A=$('#angka1'),B=$('#angka2'),H=$('#hasil'),L=$('#riwayat'),K=$('#kata'),BD=$('#board');
const O={'+':[(a,b)=>a+b,'+','Penjumlahan menggabungkan dua kumpulan menjadi satu.'],
'-':[(a,b)=>a-b,'−','Pengurangan mencari selisih antara dua bilangan.'],
'*':[(a,b)=>a*b,'×','Perkalian adalah penjumlahan berulang dalam bentuk yang lebih ringkas.'],
'/':[(a,b)=>a/b,'÷','Pembagian bertanya: berapa kali bilangan kedua muat di dalam bilangan pertama?'],
'%':[(a,b)=>a%b,'%','Sisa bagi (modulus) adalah bagian yang tertinggal setelah pembagian bulat. Dengan % 2, kita tahu bilangan itu genap atau ganjil.']};
const fmt=n=>(+n.toFixed(10)).toLocaleString('id-ID',{maximumFractionDigits:10});
const say=s=>K.textContent=s;
const hist=[];let cur='';
function tulis(s){H.textContent=s;H.classList.remove('tulis');void H.offsetWidth;H.classList.add('tulis')}
function hitung(op){
  if(A.value===''||B.value===''){say('Isi kedua angka dulu, ya.');(A.value===''?A:B).focus();return}
  const a=+A.value,b=+B.value,[f,s,ket]=O[op];
  if((op==='/'||op==='%')&&b===0){tulis('tak terdefinisi');say('Pembagian dengan nol tidak punya hasil. Coba angka kedua selain nol.');return}
  if(cur){hist.push(cur);if(hist.length>3)hist.shift()}
  cur=fmt(a)+' '+s+' '+fmt(b)+' = '+fmt(f(a,b));
  L.textContent='';hist.forEach(h=>{const p=document.createElement('p');p.textContent=h;L.append(p)});
  tulis(cur);say(ket);
}
document.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>hitung(b.dataset.op));
addEventListener('keydown',e=>{if(!e.target.closest('input')&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&O[e.key])hitung(e.key)});
$('#hapus').onclick=()=>{BD.classList.add('hapus');setTimeout(()=>{hist.length=0;cur='';L.textContent='';H.textContent='Hasil akan muncul di sini';H.classList.remove('tulis');BD.classList.remove('hapus');say('Papan sudah bersih. Silakan mulai hitungan baru.')},320)};
/* kartu identitas */
const N=$('#nama'),T=$('#lahir'),P=$('#telp'),S=$('#cap'),st=$('#cstatus');
function kartu(){
  const n=N.value.trim();
  $('#cn').textContent=n?'Prof. '+n:'Nama belum diisi';
  $('#mono').textContent=n?n.split(/\s+/).slice(0,2).map(w=>w[0]).join('').toUpperCase():'?';
  let l='Tanggal lahir belum diisi';
  if(T.value){const[y,m,d]=T.value.split('-').map(Number),now=new Date();let u=now.getFullYear()-y;if(now<new Date(now.getFullYear(),m-1,d))u--;
    l=new Date(y,m-1,d).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})+(u>=0?', usia '+u+' tahun':'')}
  $('#cl').textContent=l;
  $('#ct').textContent=P.value.trim()||'Nomor telepon belum diisi';
  S.classList.remove('on');st.textContent='';
}
[N,T,P].forEach(i=>i.addEventListener('input',kartu));
$('#form').onsubmit=e=>{e.preventDefault();
  if(!N.value.trim()){st.textContent='Isi nama dulu supaya kartu bisa disahkan.';N.focus();return}
  S.classList.remove('on');void S.offsetWidth;S.classList.add('on');st.textContent='Kartu sudah disahkan.'};
})();
