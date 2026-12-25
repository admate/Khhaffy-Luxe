const navToggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
navToggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');navToggle.setAttribute('aria-expanded',open)});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
  const select=document.querySelector('#serviceSelect');
  if(select){select.value=link.dataset.service.includes('Lashes')?'Lashes / Piercing':link.dataset.service;}
}));

document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));
  button.classList.add('active');
  const filter=button.dataset.filter;
  document.querySelectorAll('.gallery-item').forEach(item=>{
    item.classList.toggle('hide',filter!=='all' && !item.dataset.tags.split(' ').includes(filter));
  });
}));

const form=document.querySelector('#bookingForm');
form?.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  const message=[
    'Hello Khhaffy Luxe, I would like to book a session.',
    `Name: ${data.get('name')}`,
    `Service: ${data.get('service')}`,
    `Preferred date: ${data.get('date')}`,
    `Preferred time: ${data.get('time')||'Flexible'}`,
    `Message: ${data.get('message')||'No additional details.'}`
  ].join('\n');
  window.open(`https://wa.me/2348026816319?text=${encodeURIComponent(message)}`,'_blank','noopener');
});

document.querySelector('#year').textContent=new Date().getFullYear();
