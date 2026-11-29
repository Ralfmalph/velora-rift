/* Artwork assets are uploaded separately; retain existing covers until a replacement loads. */
(() => {
  const paths = {album:'album-front.jpg',band:'album-front.jpg','03':'beautiful-damage-duet.jpg',raven:'raven.jpg',kael:'kael.jpg',jax:'jax.jpg',sienna:'sienna.jpg',milo:'milo.jpg',back:'album-back.jpg',lineup:'band-lineup.jpg'};
  const galleryKeys=['album',...TRACKS.map(t=>t.art)];
  function addGallery(key,title) {
    if(gallery.querySelector('[data-gallery-key="'+key+'"]')) return;
    const b=document.createElement('button'); b.className='art'; b.dataset.galleryKey=key;
    const img=document.createElement('img'); img.src=ART[key]; img.alt=title; img.loading='lazy';
    const label=document.createElement('span'); label.textContent=title; b.append(img,label);
    b.onclick=()=>{$('#modal-title').textContent=title;$('#modal-img').src=ART[key];$('#modal-img').alt=title;dialog.showModal()};
    gallery.append(b);
  }
  Object.entries(paths).forEach(([key,file])=>{
    const src='./'+file; const probe=new Image();
    probe.onload=()=>{
      ART[key]=src;
      document.querySelectorAll('[data-art="'+key+'"]').forEach(el=>{el.src=src;el.hidden=false});
      tracks.querySelectorAll('button.track').forEach((b,i)=>{if(TRACKS[i].art===key)b.querySelector('img').src=src});
      if(TRACKS[selected].art===key)$('#playing-art').src=src;
      galleryKeys.forEach((k,i)=>{if(k===key && gallery.children[i])gallery.children[i].querySelector('img').src=src});
      if(key==='back')addGallery(key,'Beautiful Damage — Back cover');
      if(key==='lineup')addGallery(key,'VELORA RIFT — The five-member lineup');
    };
    probe.src=src;
  });
})();