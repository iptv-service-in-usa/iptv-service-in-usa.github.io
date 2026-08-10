
document.querySelectorAll('.dropbtn').forEach(btn=>{
  btn.addEventListener('click',e=>{
    const menu=btn.nextElementSibling;
    menu.style.display = menu.style.display==='block' ? 'none' : 'block';
  });
});
