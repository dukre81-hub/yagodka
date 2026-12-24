
const actions={1:'Посмотреть, что на холодильнике',2:'Развернуть список',4:'Получить чек',7:'Развязать бант',9:'Достать билеты',13:'Ответить Гене',15:'Посмотреть открытку'}



function lines(){return s.flags[s.n]===2?end:s.flags[s.n]?extra[s.n]||[]:scenes[s.n-1].lines}
const icons=['🍲','🧻','📅','⏰','🏳️','🎟️','👠']
function game(){
let n=s.n,f=s.flags[n],a=chosen(n),next=btn(s.edit&&n!==10?'Вернуться к чеку':nextLabels[n-1],'next','primary'),h=''
if(n===15)return contact()+btn(actions[15],'bonus')
if(actions[n]&&!f)return btn(actions[n],'act','primary')
if(n===13&&f===1)return btn('Коснуться туфель','act','primary')
if(n===1)return note('Сегодня, 19:00. Танцы на крыше. 2 места')+next
if(n===4)return note(s.bag.length?'Вот что вы держите в голове\n'+list().join('\n'):'Ужин, посуда, проверить уроки. Танцы отложены до выяснения')+bridge(4)+next
if(n===11){let p=phrase();return btn(p[1]+'  ↻','flip')+(f?note(p[s.short?3:2])+btn(s.short?'Сказать полностью':'Сказать короче','short')+bubble('Света — Замените детали на свои. Это один из возможных вариантов.')+bridge(11)+next:'<p>Нажмите на фразу, чтобы увидеть пример просьбы.</p>')}
if(n===14)return '<div class="paper">'+receipt().split('\n\n').map(x=>{let [t,...v]=x.split('\n');return '<b>'+t+'</b>'+v.join('<br>')}).join('')+'</div>'+btn('Скопировать себе','copy')+btn('Изменить ответы','edit')+bridge(14)+next
if(prompts[n])h='<strong>'+prompts[n]+'</strong>'
if(n===3)return h+goods.map(([id,t],i)=>btn(icons[i]+'　'+t,'bag:'+id,s.bag.includes(id)?'on':'',true)).join('')+bridge(3)+next+btn('Просто посмотреть историю','skip')
if(!prompts[n])return bridge(n)+next
h+=scenes[n-1].opts.map(([id,t])=>btn((s.seen[n]?.includes(id)?'✓ ':'')+t,'pick:'+id,a?.[0]===id?'on':'')).join('')
if(!a)return h
h+=note((n===7?'Вика — '+a[1]+'\n':'')+a[2])
if(n===12)h+=btn('Другой ответ','again')
return h+bridge(n)+next
}
