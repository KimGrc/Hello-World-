const msg=" ";
    let i=0;
    function t(){if(i<msg.length){type.textContent+=msg[i++];setTimeout(t,50)}}t();
letterBtn.onclick=()=>letter.classList.toggle('hidden');

let v=0;loveBtn.onclick=()=>{v=Math.min(v+10,100);fill.style.width=v+'%';pct.textContent=v===100?'I Love You 3000 💖♾️':v+'%';
    let h=document.createElement('div');h.textContent='💖';h.style.position='fixed';h.style.left=Math.random()*100+'vw';h.style.top='90vh';document.body.appendChild(h);h.animate([
        {transform:'translateY(0)'},{transform:'translateY(-90vh)'}],{duration:2000});setTimeout(()=>h.remove(),2000);}

const imgs=['https://placehold.co/400x250/f8c/fff?text=Memory+1','https://placehold.co/400x250/c9f/fff?text=Memory+2','https://placehold.co/400x250/f9c/fff?text=Memory+3'];
    let idx=0;
    function show(){mem.src=imgs[idx]}next.onclick=()=>{idx=(idx+1)%imgs.length;
        show()};prev.onclick=()=>{idx=(idx+imgs.length-1)%imgs.length;show()};

for(let s=0;s<40;s++)
    {let e=document.createElement('div');e.className='star';e.textContent=Math.random()>.5?'★':'❤';e.style.left=Math.random()*100+'vw';e.style.animationDelay=Math.random()*4+'s';document.body.appendChild(e);}