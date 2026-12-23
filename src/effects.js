function effects(n,f){
const box=$('section')
let html=''
if(n===1&&f)html='<div class="ticket">Танцы на крыше<br>Сегодня　19:00　·　2 места</div>'
if(n===2&&f)html='<div class="roll">Ужин<br>Посуда<br>Проверить уроки<br>···<br>Танцы?</div>'
if(n===3&&s.bag.length)html='<div class="drop">'+icons[goods.findIndex(g=>g[0]===s.bag.at(-1))]+'</div>'
if(n===4&&f||n===6&&chosen(6))html='<div class="wheel"></div>'
if(n===6&&chosen(6))html+='<div class="prop">'+['⏳','📆','⏰'][+s.answers[6]]+'</div>'
if(n===7&&f)html='<div class="polaroid"><img src="art/11-400.webp" alt="Вика на сцене"></div>'
if(n===13&&f===2)html='<div class="prop shoes">👠 👠</div>'
if(n===14)html='<aside>Один вымышленный вечер Вики</aside>'
if(html)box.insertAdjacentHTML('beforeend',html)
}
