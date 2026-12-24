const $=q=>document.querySelector(q),modal=$('dialog')
const btn=(t,a,c='',drag=false)=>'<button data-a="'+a+'" class="'+c+'" '+(drag?'draggable="true"':'')+'>'+t+'</button>'
const note=t=>'<div class="note">'+t+'</div>'
function bubble(t){if(!/^(Вика|Рита|Света|Гена|Свёкла) — /.test(t))return '<p class="story">'+t+'</p>';let [who,...words]=t.split(' — ');return '<div class="bubble"><b>'+who+'</b>'+words.join(' — ')+'</div>'}
function popup(html){modal.innerHTML=html+btn('Закрыть','close');if(!modal.open)modal.showModal()}
function go(n,editing=false){const fromEdit=s.edit;s.n=n;s.edit=editing;s.max=Math.max(s.max,n);s.k=0;s.all=false;if(editing||n===14&&(s.max===15||fromEdit))s.k=Math.max(0,scenes[n-1].lines.length-1);if(!editing&&n!==11)delete s.flags[n];emit('scene_view');if(n===15)emit('story_finish');render(true)}
const num=n=>String(n).padStart(2,'0')
function render(top=false){
 let n=s.n,d=scenes[n-1],ls=lines(),more=!s.all&&s.k<ls.length-1,f=s.flags[n],focus=document.activeElement?.dataset?.a
 document.body.className=s.still?'still':''
 $('header').innerHTML=btn('← Назад','back')+'<span>Огородск</span><em>'+num(n)+' / 15</em>'+btn(s.still?'Без движения':'Движение','motion')+btn('☰ Меню','menu')
 $('header button').disabled=n===1&&!s.k&&!f
 let hot=more?'line':n===15?'bonus':actions[n]&&(!f||n===13&&f===1)?'act':'',clock=n<9?'17:30':n<13?'18:20':n===13?'18:55':'19:00'
 let badge=hot==='act'?n===13&&f?'Туфли':actions[n]:n===15?'Открытка':''
 let pic='<img width="620" height="620" src="art/'+n+'-620.webp" srcset="art/'+n+'-400.webp 400w, art/'+n+'-620.webp 620w" sizes="(max-width: 480px) 95vw, 620px" alt="'+d.alt+'">'
 if(n===15&&config.portrait)pic='<img alt="Света" src="'+config.portrait+'">'
 $('section').innerHTML=(hot?btn(pic+(badge?'<i>'+badge+'</i>':''),hot,'frame'):pic)+'<time>'+clock+'</time>'+(n>=3?btn('🛒 '+s.bag.map(id=>icons[goods.findIndex(g=>g[0]===id)]).join('')+' В тележке '+s.bag.length+' из 7','cart','cart'):'')+(n===9?'<aside>Света · Психолог по отношениям</aside>':'')
 $('article').innerHTML='<div class="eyebrow">'+(n===1?'Интерактивный комикс':n===12?'Репетируем разговор Вики про сегодняшний ужин':'Глава '+num(n))+'</div>'+(n===1?'<h1>Баба ягодка,<br><span>а муж овощ</span></h1><p>История одной женщины, которая так хорошо научилась заботиться обо всех, что однажды забыла про себя.</p>':'<h2>'+d.title+'</h2>')+(s.all?ls:ls.slice(s.k,s.k+1)).map(bubble).join('')+(more?btn('Дальше　→','line','primary')+btn('Показать весь фрагмент','all','plain'):game())+(!more&&ls.length>1&&!s.all?btn('Показать весь фрагмент','all','plain'):'')
 if(n<15)new Image().src='art/'+(n+1)+'-620.webp'
 save()
 $('section').dataset.scene=n; $('section').dataset.step=f||0; effects(n,f); if(top){scrollTo(0,0);$('article').tabIndex=-1;$('article').focus({preventScroll:true})}
 else if(focus)(document.querySelector('article [data-a="'+focus+'"]')||document.querySelector('header [data-a="'+focus+'"]')||$('article button'))?.focus({preventScroll:true})
}
function map(ids,edit=false){popup('<h2>'+(edit?'Изменить ответы':'Карта истории')+'</h2>'+ids.map(i=>btn(num(i)+' · '+scenes[i-1].title,(edit?'editgo:':'go:')+i)).join(''))}
let last=0
document.addEventListener('click',e=>{
 let el=e.target.closest('button');if(!el||e.detail>1&&Date.now()-last<350)return
 last=Date.now()
 let [a,v]=el.dataset.a.split(':'),n=s.n
 if(!s.started&&['line','all','act'].includes(a)){s.started=true;emit('story_start')}
 switch(a){
 case 'close':return modal.close()
 case 'menu':return popup(btn('О Свете и консультации','about')+btn('Карта истории','map')+btn('Пройти заново','reset'))
 case 'about':return popup('<h2>'+config.psychologistName+'</h2>'+contact())
 case 'map':return map(Array.from({length:s.max},(_,i)=>i+1))
 case 'edit':return map([3,8,10,11],true)
 case 'go':case 'editgo':modal.close();return go(+v,a==='editgo')
 case 'reset':return popup('<h2>Сбросить историю?</h2>'+btn('Да, начать заново','yes','primary'))
 case 'yes':modal.close();s=fresh();return go(1)
 case 'back':if(s.all){s.all=false;s.k=Math.max(0,lines().length-2);break}if(s.edit)return go(14);if(s.k)s.k--;else if(s.all){s.all=false;s.k=Math.max(0,lines().length-2)}else if(s.flags[n]){s.flags[n]--;s.k=Math.max(0,lines().length-1)}else return go(Math.max(1,n-1));break
 case 'motion':s.still=!s.still;break
 case 'line':s.k++;render();if($('article').getBoundingClientRect().top<0)$('article').scrollIntoView();return
 case 'all':s.all=true;render();$('article').scrollIntoView();return
 case 'act':s.flags[n]=(s.flags[n]||0)+1;s.k=0;s.all=false;render();if($('article').getBoundingClientRect().top<0)$('article').scrollIntoView();return
 case 'cart':return popup('<h2>В тележке '+s.bag.length+' из 7</h2>'+list().join('<br>')+btn('Изменить выбор','go:3'))
 case 'bag':s.bag=s.bag.includes(v)?s.bag.filter(x=>x!==v):[...s.bag,v];break
 case 'skip':s.bag=[];return go(s.edit?14:4)
 case 'pick':if(n===10&&s.answers[n]!==v){s.short=false;delete s.flags[11]}s.answers[n]=v;if(s.seen[n]&&!s.seen[n].includes(v))s.seen[n].push(v);break
 case 'again':delete s.answers[12];break
 case 'flip':s.flags[11]=1;break
 case 'short':s.short=!s.short;break
 case 'next':if(s.edit)return n===10?go(11,true):go(14);return go(n+1)
 case 'bonus':return popup('<img src="art/16-620.webp" alt="Гена оставляет записку на холодильнике">'+note('Четверг. У Вики танцы'))
 case 'contact':emit('contact_click');return window.open(url(config.contactUrl),'_blank','noopener,noreferrer')
 case 'copy':return copy(receipt())
 case 'ask':return copy(ask)
 case 'hello':return copy(greeting)
 case 'terms':return terms()
 case 'share':return share()
 }
 render()
 if(['pick','flip','short'].includes(a))$('.note')?.scrollIntoView({block:'nearest'})
})
document.ondragstart=e=>{if(e.target.draggable&&e.target.dataset.a?.startsWith('bag:'))e.dataTransfer.setData('text/plain',e.target.dataset.a.slice(4))}
document.ondragover=e=>{if(e.target.closest('section'))e.preventDefault()}
document.ondrop=e=>{e.preventDefault();let id=e.dataTransfer.getData('text/plain');if(s.n===3&&goods.some(g=>g[0]===id)&&!s.bag.includes(id)){s.bag.push(id);render()}}
render();emit('scene_view')
if(resume)popup('<h2>Продолжить с главы '+num(s.n)+'?</h2>'+btn('Продолжить','close','primary')+btn('Начать заново','reset'))
