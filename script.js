// Daftar kata: [kategori, teks]. Isi di bawah masih contoh.
const items=[
['Exp','EASTEREXP'],
['Exp','Sub2Fer999'],
['Exp','Enyu_is_Pro'],
['Exp','JCWK'],
['Exp','StarcodeHEO'],
['Exp','MagicBUS'],
['Exp','KittGaming'],
['Exp','Sub2CaptainMaui'],
['Exp','Sub2OfficialNoobie'],
['Exp','TheGreatAce'],
['Exp','Sub2NoobMaster123'],
['Exp','Sub2Daigrock'],
['Exp','Axiore'],
['Exp','StrawHatMaine'],
['Exp','TantaiGaming'],
['Exp','TantaiGaming'],
['Exp','SUB2GAMERROBOT_EXP1'],
['Stats','KITT_RESET'],
['Stats','Sub2UncleKizaru']
].map(([c,t])=>({c,t}));
const $=id=>document.getElementById(id);
let cat='Semua',timer;
function toast(m){$('toast').textContent=m;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,2000)}
function el(tag,props){return Object.assign(document.createElement(tag),props)}
function render(){
  $('chips').replaceChildren(...['Semua','Exp','Stats'].map(n=>{
    const b=el('button',{type:'button',textContent:n,onclick:()=>{cat=n;render()}});b.setAttribute('aria-pressed',n===cat);return b}));
  const shown=items.filter(i=>cat==='Semua'||i.c===cat);
  $('list').replaceChildren(...shown.map(i=>{
    const a=el('article',{className:'box'}),text=el('div',{className:'text',textContent:i.t}),row=el('div',{className:'row'});
    const copy=el('button',{className:'copy',textContent:'SALIN'});
    copy.onclick=async()=>{
      try{await navigator.clipboard.writeText(i.t);copy.textContent='TERSALIN!';copy.classList.add('done');toast('+1 TERSALIN!');
        setTimeout(()=>{copy.textContent='SALIN';copy.classList.remove('done')},1500)}
      catch(e){getSelection().selectAllChildren(text);toast('TEKS DIPILIH, SALIN MANUAL')}
    };
    row.append(copy);a.append(el('small',{textContent:i.c}),text,row);return a;
  }));
  if(!shown.length)$('list').append(el('p',{textContent:'Belum ada kata di sini.'}));
}
render();
