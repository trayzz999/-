const track=(name,detail={})=>{window.dispatchEvent(new CustomEvent('viva:analytics',{detail:{name,...detail}}));console.info('[Viva analytics]',name,detail)};
document.querySelectorAll('[data-event]').forEach(el=>el.addEventListener('click',()=>track(el.dataset.event)));
const dialog=document.querySelector('.lightbox');
document.querySelectorAll('.work-card').forEach(card=>card.addEventListener('click',()=>{dialog.querySelector('img').src=card.dataset.image;dialog.querySelector('img').alt=card.querySelector('img').alt;dialog.showModal()}));
dialog?.querySelector('button').addEventListener('click',()=>dialog.close());
document.querySelectorAll('.filters button').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filters .active').classList.remove('active');button.classList.add('active');document.querySelectorAll('.work-card').forEach(card=>card.classList.toggle('hidden',button.dataset.filter!=='all'&&!card.dataset.category.includes(button.dataset.filter)))}));
