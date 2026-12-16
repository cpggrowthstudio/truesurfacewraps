/* Finishwork Studio: menu, forms, chat */
/* Paste the Apps Script web app URL (ends in /exec) here. Both forms use it. */
window.TSW_SCRIPT_URL='https://script.google.com/macros/s/AKfycbyrQbDi1z2OEsCY3PVVsmfZ5qFBxCYsHoToJ6fQxRZvb6AGcCwSluD698zBw-op5sOQ/exec';
(function(){
  var b=document.querySelector('.nav-burger'),h=document.querySelector('.nav');
  if(b&&h){b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});}
})();
(function(){
  /* Paste the Apps Script web app URL here after deploying it */
  var SCRIPT_URL=window.TSW_SCRIPT_URL;
  var f=document.getElementById('quote-form'); if(!f) return;
  var topic=new URLSearchParams(location.search).get('topic');
  var notes=f.elements.notes, msgs={trade:'Please send the trade package (spec sheet, data sheets, COI, WSIB).',samples:'Please send a sample kit.',onepager:'Please send the one-page summary for this service.'};
  if(topic&&msgs[topic]&&notes&&!notes.value) notes.value=msgs[topic];
  var inp=document.getElementById('q-photos'),hint=document.getElementById('q-photo-hint');
  inp.addEventListener('change',function(){var n=inp.files.length;hint.textContent=n?n+' photo'+(n>1?'s':'')+' selected'+(n>10?' (we will send the first 10)':''):'No photos selected';});
  function shrink(file){return new Promise(function(res){
    var r=new FileReader();r.onload=function(){var img=new Image();img.onload=function(){
      var m=1600,w=img.width,h=img.height,s=Math.min(1,m/Math.max(w,h)),c=document.createElement('canvas');
      c.width=Math.round(w*s);c.height=Math.round(h*s);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      res({name:file.name.replace(/\.[^.]+$/,'')+'.jpg',type:'image/jpeg',data:c.toDataURL('image/jpeg',0.8).split(',')[1]});
    };img.onerror=function(){/* Browser can't decode it (e.g. HEIC on Chrome/Android): send the original if it's small enough */res(file.size<=4e6?{name:file.name,type:file.type||'image/heic',data:String(r.result).split(',')[1]}:null)};img.src=r.result;};r.onerror=function(){res(null)};r.readAsDataURL(file);});}
  f.addEventListener('submit',function(e){
    e.preventDefault();var err=document.getElementById('q-error');err.textContent='';
    if(f.elements.website.value) return;
    if(!/^https:/.test(SCRIPT_URL||'')){err.textContent='Online quotes are not switched on yet. Please email your photos to ahmed@finishworkstudio.ca.';return;}
    if(!f.elements.name.value.trim()||!/^\S+@\S+\.\S+$/.test(f.elements.email.value)){err.textContent='Please add your name and a valid email so we can send your price.';return;}
    var btn=document.getElementById('q-submit');btn.disabled=true;btn.firstChild.textContent='Sending… ';
    var d={formType:'quote',page:location.pathname,submittedAt:new Date().toISOString()};
    ['propertyType','quantity','timing','name','role','email','phone','location','notes'].forEach(function(k){var el=f.elements[k];d[k]=el?(el.value||''):''});
    var pt=f.querySelector('input[name=propertyType]:checked');d.propertyType=pt?pt.value:'';
    d.surfaces=[].map.call(f.querySelectorAll('input[name=surfaces]:checked'),function(x){return x.value}).join(', ');
    d.consent=f.elements.consent.checked?'yes':'no';
    var files=[].slice.call(inp.files,0,10);
    Promise.all(files.map(shrink)).then(function(ph){
      d.photos=ph.filter(Boolean);
      return fetch(SCRIPT_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)});
    }).then(function(){f.hidden=true;var done=document.getElementById('quote-done');done.hidden=false;done.scrollIntoView({behavior:'smooth',block:'center'});})
    .catch(function(){btn.disabled=false;btn.firstChild.textContent='Send my photos ';err.textContent='Something went wrong sending the form. Please email ahmed@finishworkstudio.ca instead.';});
  });
})();
/* Live chat (Tawk.to, free). Chats ring on the Tawk.to phone app and email.
   Paste your Property ID from tawk.to > Administration > Chat Widget > Direct Chat Link
   (https://tawk.to/chat/PROPERTY_ID/WIDGET_ID). Chat stays off until it is set. */
(function(){
  var TAWK_PROPERTY='6b22297e8899fc43c475d580', TAWK_WIDGET='1k9un45bf';
  if(/^PASTE/.test(TAWK_PROPERTY)) return;
  window.Tawk_API=window.Tawk_API||{};window.Tawk_LoadStart=new Date();
  var s=document.createElement('script');s.async=true;s.src='https://embed.tawk.to/'+TAWK_PROPERTY+'/'+TAWK_WIDGET;s.charset='UTF-8';s.setAttribute('crossorigin','*');document.body.appendChild(s);
})();
/* Trade page: sample kit request (same Apps Script endpoint) */
(function(){
  var f=document.getElementById('sample-form'); if(!f) return;
  var url=(window.TSW_SCRIPT_URL||'');
  f.addEventListener('submit',function(e){
    e.preventDefault(); var err=f.querySelector('[data-err]'); err.textContent='';
    if(f.elements.website.value) return;
    if(!/^https:/.test(url)){err.textContent='Sample requests are not switched on yet. Please email ahmed@finishworkstudio.ca.';return;}
    var g=function(k){return (f.elements[k].value||'').trim()};
    if(!g('name')||!/^\S+@\S+\.\S+$/.test(g('email'))){err.textContent='Please add your name and a valid email.';return;}
    var d={formType:'samples',page:location.pathname,submittedAt:new Date().toISOString(),name:g('name'),email:g('email'),
      role:'Designer / contractor: '+g('firm'),propertyType:'Sample kit request',location:g('address'),
      notes:'Project: '+g('project')+'\nFinishes: '+g('look'),consent:'no',photos:[]};
    fetch(url,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)})
      .then(function(){f.hidden=true;document.getElementById('sample-done').hidden=false;})
      .catch(function(){err.textContent='Something went wrong. Please email ahmed@finishworkstudio.ca.';});
  });
})();
