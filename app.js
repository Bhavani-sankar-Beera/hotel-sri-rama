const $ = selector => document.querySelector(selector)
const icons = {
  search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  heart:'<path d="M12 21 3 12C-2 5 7 0 12 6C17 0 26 5 21 12Z"/>',
  bag:'<path d="M4 7H20L21 21H3ZM9 9V5a3 3 0 0 1 6 0v4"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  all:[3,14].flatMap(x=>[3,14].map(y=>`<rect x="${x}" y="${y}" width="7" height="7" rx="1.5"/>`)).join('')
}
const icon = name => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${icons[name]}</svg>`
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))

const key = 'sri-rama.menu.v2'
let state
try { state = JSON.parse(localStorage.getItem(key)) } catch {}
const favorites = new Set(menu.filter(d=>Array.isArray(state?.favorites) && state.favorites.includes(d.id)).map(d=>d.id))
const cart = new Map()
for(const {id} of menu){
  const qty = state?.cart?.[id]
  if(Number.isInteger(qty) && qty>0 && qty<=99) cart.set(id,qty)
}
function save(){
  try {
    localStorage.setItem(key, JSON.stringify({favorites:[...favorites],cart:Object.fromEntries(cart)}))
  } catch { $('#storage-status').textContent='Storage unavailable. Your selections will reset on reload.' }
}

let category='All', onlyVeg=false, saved=false
function photo(id){
  return `<img class="photo" loading="lazy" alt="" src="assets/food/${id}.webp">`
}
const categories = new Set(menu.map(d=>d.category))
for(const name of ['All',...categories]){
  const button = document.createElement('button')
  button.innerHTML=(name==='All'?icon('all'):photo(menu.find(d=>d.category===name).id))+name
  button.onclick=()=>{
    category=name
    saved=false
    $('#query').value=''
    render()
    button.scrollIntoView({block:'nearest',inline:'nearest'})
    if ($('.heading').getBoundingClientRect().top < $('nav').getBoundingClientRect().bottom) {
      window.scrollBy(0, $('.heading').getBoundingClientRect().top - $('nav').getBoundingClientRect().bottom)
    }
  }
  $('nav').append(button)
}
function controls({id,name}){
  const n=cart.get(id)
  return `<div class="controls" data-id="${id}">${n?`<button data-action="minus" aria-label="Remove one ${name}">−</button>${n}`:''}<button data-action="plus" aria-label="Add ${name}" ${n===99?'disabled':''}>${n?'+':'Add <span>+</span>'}</button></div>`
}
function render(){
  const q=$('#query').value.trim().toLowerCase().split(/\s+/)
  const dishes=menu.filter(d=>(!saved||favorites.has(d.id)) && (!onlyVeg||d.veg) &&
    (category==='All'||category===d.category) && q.every(word=>(d.name+' '+d.category).toLowerCase().includes(word)))
  $('h2').textContent=saved?'Favorites':q[0]?'Search results':category==='All'?'Our Menu':category
  $('#results').textContent=dishes.length+(dishes.length===1?' dish':' dishes')
  $('#saved').setAttribute('aria-pressed',saved)
  $('#veg').setAttribute('aria-checked',onlyVeg)
  document.querySelectorAll('nav button').forEach(b=>b.setAttribute('aria-pressed',!saved && b.textContent===category))
  $('#grid').innerHTML=dishes.map(d=>`<article data-id="${d.id}">
    <div class="image">${photo(d.id)}
      <button class="heart" data-action="favorite" aria-label="Favorite ${d.name}" aria-pressed="${favorites.has(d.id)}">${icon('heart')}</button>
    </div>
    <div class="info"><h3><i class="${d.veg?'green':'red'}" role="img" aria-label="${d.veg?'Vegetarian':'Non-vegetarian'}"></i>${d.name}</h3>
    <p>${d.veg?'Veg':'Non-veg'} · ${d.category}</p><div class="price">₹${d.price}${controls(d)}</div></div>
  </article>`).join('') || `<div class="empty">${saved&&!favorites.size?'Tap a heart to save a dish.':'No dishes match your filters.'}<br><button id="reset">See all dishes</button></div>`
  updateOrder()
}
function updateOrder(){
  $('#bag').classList.toggle('has-items',cart.size>0)
  $('#count').textContent=[...cart.values()].reduce((a,b)=>a+b,0)
  let total=0
  $('#lines').innerHTML=menu.filter(d=>cart.has(d.id)).map(d=>{
    const amount=d.price*cart.get(d.id)
    total+=amount
    return `<div class="line">${photo(d.id)}<div>${d.name}<br>₹${amount}</div>${controls(d)}</div>`
  }).join('')+(total?`<div class="total">Total <strong>₹${total}</strong></div><p>Show this list to your server to place your order.</p><button id="clear">Clear order</button>`:'<p>Your order is empty.</p><button id="browse">Explore menu</button>')
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button')
  if(!b) return
  if(b.id==='reset'){onlyVeg=false;$('nav button').click()}
  if(b.id==='close') $('dialog').close()
  if(b.id==='browse'){
    $('dialog').close()
    onlyVeg=false
    $('nav button').click()
    window.scrollTo(0,0)
  }
  if(b.id==='clear' && confirm('Remove all dishes from your order?')){cart.clear();save();render()}
  const action=b.dataset.action
  if(!action) return
  const id=Number(b.closest('[data-id]').dataset.id)
  if(action==='favorite'){
    if(favorites.has(id)) favorites.delete(id)
    else favorites.add(id)
    if(saved) render()
    else b.setAttribute('aria-pressed',favorites.has(id))
  } else {
    const n=(cart.get(id)||0)+(action==='plus'?1:-1)
    if(n>0) cart.set(id,Math.min(99,n))
    else cart.delete(id)
    const inDialog=$('dialog').open
    const selector=`.controls[data-id="${id}"]`
    const control=$('#grid '+selector)
    if(control) control.outerHTML=controls(menu.find(d=>d.id===id))
    updateOrder()
    const group=$((inDialog?'#lines ':'#grid ')+selector)
    const next=group?.querySelector('[data-action="'+action+'"]:enabled') || group?.querySelector('button:enabled') || $('#close')
    next.focus({preventScroll:true})
  }
  save()
})
$('#bag').onclick=()=>{
  $('dialog').showModal()
  $('#lines').scrollTop=0
}
function showResults(){
  render()
  $('nav').scrollLeft=0
  const offset=$('.heading').getBoundingClientRect().top-$('nav').getBoundingClientRect().bottom
  if(offset<0) window.scrollBy(0,offset)
}
$('#saved').onclick=()=>{saved=!saved;category='All';$('#query').value='';showResults()}
$('#query').oninput=()=>{category='All';saved=false;showResults()}
$('#veg').onclick=()=>{onlyVeg=!onlyVeg;render()}
render()
