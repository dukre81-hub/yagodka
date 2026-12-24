const fresh=()=>({v:2,n:1,max:1,k:0,bag:[],answers:{},seen:{6:[],12:[]},flags:{},short:false,edit:false,still:matchMedia('(prefers-reduced-motion: reduce)').matches})
let s=fresh(),resume=false
try{
 const x=JSON.parse(sessionStorage.vika)
 if(x.v===2&&Number.isInteger(x.n)&&x.n>=1&&x.n<=x.max&&x.max<=15&&Number.isInteger(x.k)&&x.k>=0&&x.k<20&&x.bag.every(id=>goods.some(g=>g[0]===id))&&Object.entries(x.answers).every(([i,a])=>scenes[+i-1].opts.some(o=>o[0]===a))&&[6,12].every(i=>x.seen[i].every(a=>['0','1','2'].includes(a)))&&x.flags&&(! (x.max>=11)||x.answers[10])&&(x.max<14||x.answers[8])){s=x;resume=true}
}catch{}
function save(){try{sessionStorage.vika=JSON.stringify(s)}catch{}}
function emit(name){if(config.analyticsEnabled)document.dispatchEvent(new CustomEvent(name,{detail:name==='scene_view'?{scene:s.n}:{}}))}
const chosen=i=>scenes[i-1].opts.find(o=>o[0]===s.answers[i])
const phrase=()=>phrases.find(p=>p[0]===s.answers[10])
const list=()=>goods.filter(g=>s.bag.includes(g[0])).map(g=>g[1])
function receipt(){return [['Ваш персональный чек'],...(s.bag.length?[['На мне часто держится',...list()]]:[]),['Сейчас мне хочется','«'+chosen(8)[1]+'»'],['Что мне хотелось бы изменить',chosen(10)[1]],['С чего я могу попробовать начать',phrase()[s.short?3:2],'Замените детали на свои'],['Вопрос от Светы',questions[phrases.indexOf(phrase())]]].map(a=>a.join('\n')).join('\n\n')}
