document.querySelector('.inquiry-form')?.addEventListener('submit',event=>{
  event.preventDefault();
  const form=event.currentTarget;
  if(!form.reportValidity())return;
  const values=new FormData(form),en=form.dataset.lang==='en';
  const text=en
    ? `Hello CMX, I would like to discuss a personalized workspace.\nBusiness: ${values.get('business')}\nTools we use: ${values.get('tools')}\nWhat we want to simplify: ${values.get('goal')}`
    : `Hola CMX, me gustaría revisar un espacio de trabajo personalizado.\nNegocio: ${values.get('business')}\nHerramientas que utilizamos: ${values.get('tools')}\nQué queremos simplificar: ${values.get('goal')}`;
  window.location.assign('https://wa.me/525516509699?text='+encodeURIComponent(text));
});
