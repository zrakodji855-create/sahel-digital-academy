const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');

toggle?.addEventListener('click',()=>{
  const open=nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded',String(open));
});

nav?.querySelectorAll('a').forEach(a=>
  a.addEventListener('click',()=>nav.classList.remove('open'))
);

document.querySelector('#year').textContent=new Date().getFullYear();

const AIRTABLE_FORM_URL='https://airtable.com/appZfj53pG9S65uUl/pag37EuONOH820Kxw/form';

const form=document.querySelector('#interest-form');

form?.addEventListener('submit',e=>{
  e.preventDefault();
  if(!form.reportValidity()) return;

  const d=new FormData(form);
  const language=d.get('language')==='Les deux'
    ?'Français et Fulfulde'
    :d.get('language');

  const url=new URL(AIRTABLE_FORM_URL);
  url.searchParams.set('prefill_Nom complet',d.get('name'));
  url.searchParams.set('prefill_Téléphone',d.get('phone'));
  url.searchParams.set('prefill_Langue préférée',language);

  document.querySelector('#form-status').textContent=
    'Ouverture du formulaire Airtable…';

  window.location.href=url.toString();
});

if('serviceWorker' in navigator){
  window.addEventListener('load',()=>
    navigator.serviceWorker.register('./sw.js').catch(()=>{})
  );
}
