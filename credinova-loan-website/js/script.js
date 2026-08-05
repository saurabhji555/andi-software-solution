const $=s=>document.querySelector(s);
document.querySelector('.menu')?.addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN');
function emi(p,r,y){r/=1200;let n=y*12;return r?p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):p/n}
const a=$('#amount'),r=$('#rate'),t=$('#tenure');
function calc(){if(!a)return;
    let p=+a.value,x=+r.value,y=+t.value,e=emi(p,x,y),tot=e*y*12;$('#amountVal').textContent=money(p);
    $('#rateVal').textContent=x.toFixed(2)+'%';$('#tenureVal').textContent=y+' '+(y==1?'Year':'Years');
    $('#emi').textContent=money(e);
    $('#principal').textContent=money(p);
    $('#interest').textContent=money(tot-p);
    $('#total').textContent=money(tot)}[a,r,t].filter(Boolean).forEach(x=>x.addEventListener('input',calc));calc();
    const ha=$('#heroAmount'),hr=$('#heroRange');
    function hero(){if(!ha)return;
        hr.value=ha.value;
        $('#heroEmi').textContent=money(emi(+ha.value,11,5))}ha?.addEventListener('input',hero);
        hr?.addEventListener('input',()=>{ha.value=hr.value;hero()});hero();
        function toast(m){let x=$('#toast');if(!x)return;x.textContent=m;
            x.classList.add('show');
            setTimeout(()=>x.classList.remove('show'),3000)}function handleForm(e,m){e.preventDefault();
                toast(m);e.target.reset()}function subscribe(e){e.preventDefault();
                    toast("You're subscribed to The Money Note!");
                    e.target.reset()}function toggleChat(){document.querySelector('.chat').classList.toggle('open')}function chat(m){$('#chatbox').insertAdjacentHTML('beforeend',`<p style="font-size:11px;background:#f5f7f2;padding:8px;border-radius:8px">${m}</p>
                        <p style="font-size:11px">Absolutely! A loan specialist can help. Try Apply Now or Contact us.</p>`)}
                        function sendChat(){let i=$('#chatinput');if(i.value.trim()){chat(i.value);i.value=''}}