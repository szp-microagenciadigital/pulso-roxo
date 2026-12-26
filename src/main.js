import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const extras = [['Banana',2],['Morango',3],['Manga',3],['Mirtilo',4],['Granola',2],['Coco',2]]
const bowls = [['Clássico',[0,4],'classico'],['Tropical',[2,0,5],'tropical'],['Intenso',[1,3,4],'intenso']]
const motion = matchMedia('(prefers-reduced-motion: no-preference)')
function photo(file, alt = ''){
  const img = new Image(900,900)
  const root = import.meta.env.BASE_URL + 'images/' + file
  img.alt = alt
  img.loading = 'lazy'
  img.decoding = 'async'
  img.sizes = '(max-width:740px) 88vw, min(32vw, 480px)'
  img.srcset = root+'-480.webp 480w, '+root+'-900.webp 900w'
  img.src = root+'-480.webp'
  img.dataset.file = file
  return img
}
document.querySelectorAll('#ingredientes article').forEach((article,i)=>{
  const crop = document.createElement('div')
  crop.className = 'detail'
  crop.append(photo(['base-bowl','intenso','classico'][i]))
  article.prepend(crop)
})
const stage = document.querySelector('.stage')
const chips = document.querySelector('#chips')
stage.append(photo('base-bowl','Bowl com base de açaí'))
const toppings = extras.map(([name])=>{
  const layer = document.createElement('span')
  layer.className = 'topping'
  layer.dataset.ingredient = name
  layer.setAttribute('aria-hidden','true')
  stage.append(layer)
  const piece = document.createElement('span')
  layer.append(piece)
  return piece
})

function renderToppings(animate = true){
  toppings.forEach((layer,i)=>{
    const selected = inputs[i].checked
    if(animate && layer.active === selected) return
    layer.active = selected
    gsap.killTweensOf(layer)
    const pose = selected
      ? {opacity:1, yPercent:0, scale:1}
      : {opacity:0, yPercent:-18, scale:.83}
    if(!animate || !motion.matches) gsap.set(layer,pose)
    else gsap.to(layer,{
      ...pose, duration:selected ? .38 : .2,
      ease:selected ? 'back.out(1.15)' : 'power2.in'
    })
  })
}
const currency = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'})
const price = ids => currency.format(ids.reduce((sum,i)=>sum+extras[i][1],16))
const form = document.querySelector('form')
const inputs = extras.map(([name,value])=>{
  const label = document.createElement('label')
  const input = document.createElement('input')
  input.type = 'checkbox'
  const surcharge = document.createElement('span')
  surcharge.textContent = '+ ' + currency.format(value)
  label.append(input, name, surcharge)
  form.querySelector('fieldset').append(label)
  return input
})
function update(){
  const ids = inputs.flatMap((el,i)=>el.checked?[i]:[])
  const recipe = bowls.find(([,items])=>items.length===ids.length && items.every(i=>ids.includes(i)))
  const title = recipe?.[0] ?? (ids.length ? 'Sua mistura' : 'Base de açaí')
  renderToppings()
  document.querySelector('#blend').textContent = title
  chips.replaceChildren(...ids.map(i=>{
    const chip = document.createElement('li')
    chip.textContent = extras[i][0]
    return chip
  }))
  const total = form.querySelector('output')
  total.value = price(ids)
  total.setAttribute('aria-label',title+' — total ilustrativo')
}
renderToppings(false)
motion.addEventListener('change',()=>renderToppings(false))
update()
form.addEventListener('change',update)
form.addEventListener('reset',()=>requestAnimationFrame(update))
window.addEventListener('pageshow',update)
for(const [name,ids,file] of bowls){
  const article = document.createElement('article')
  const list = ids.map(i=>extras[i][0].toLowerCase())
  const heading = document.createElement('h3')
  heading.textContent = name
  const description = document.createElement('p')
  description.textContent = `Açaí com ${new Intl.ListFormat('pt-BR').format(list)}.`
  const link = document.createElement('a')
  link.href = '#montar'
  link.setAttribute('aria-label', `Personalizar ${name} por ${price(ids)}`)
  const action = document.createElement('span')
  action.textContent = 'Personalizar ↗'
  link.append(price(ids) + ' ', action)
  article.append(photo(file,'Bowl '+name), heading, description, link)
  link.onclick = ()=>{
    inputs.forEach((input,i)=>input.checked=ids.includes(i))
    update()
  }
  document.querySelector('#recipes').append(article)
}

// Contorno ondulado do selo
const points = Array.from({length:360},(_,i)=>{
  const angle = i*Math.PI/180
  const r = 56+2.6*Math.cos(20*angle)
  return [r*Math.cos(angle),r*Math.sin(angle)].join(',')
})
document.querySelector('#edge').setAttribute('d','M'+points.join(' L')+'Z')

gsap.registerPlugin(ScrollTrigger)
const media = gsap.matchMedia()
media.add('(hover: none) and (prefers-reduced-motion: no-preference)',()=>{
  let disposed = false
  gsap.utils.toArray('#recipes img').forEach(img=>{
    const entrance = gsap.from(img,{
      y:20, opacity:.35, scale:.95, duration:.65, ease:'power2.out',
      paused:true, clearProps:'transform,opacity'
    })
    // A imagem lazy pode ficar pronta depois que o cartão entra na tela.
    ScrollTrigger.create({
      trigger:img.parentElement, start:'top 92%',
      endTrigger:img, end:'bottom top',
      onToggle(self){
        if(!self.isActive) return
        const play = ()=>{
          if(!disposed && self.isActive) entrance.restart()
        }
        img.decode().then(play, play)
      }
    })
  })
  return ()=>{ disposed = true }
})
media.add('(prefers-reduced-motion: no-preference)',()=>{
  gsap.timeline({defaults:{ease:'power3.out'}})
    .from('.copy > :not(h1), h1 span',{y:16,opacity:0,duration:.75,stagger:.09,clearProps:'transform,opacity'})
    .from('.art',{scale:.84,rotation:-9,opacity:0,duration:1.15},.05)
  gsap.to('.art img',{rotation:7,yPercent:6,ease:'none',
    scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:.6}})
  gsap.utils.toArray('.detail img').forEach(img=>{
    gsap.fromTo(img,{yPercent:-3},{yPercent:3,ease:'none',
      scrollTrigger:{trigger:img.parentElement,scrub:.5}})
  })
  gsap.utils.toArray('.block h2, #ingredientes article').forEach(el=>{
    gsap.from(el,{y:24,opacity:0,duration:.6,ease:'power2.out',
      scrollTrigger:{trigger:el,start:'top 97%',once:true}
    })
  })
})
document.fonts.ready.then(()=>ScrollTrigger.refresh())
