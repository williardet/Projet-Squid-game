var menu_toggle=document.querySelector('.menu-toggle');
var menu=document.querySelector('.menu');
menu_toggle.onclick=function(){
    menu_toggle.classList.toggle('active')
    menu.classList.toggle('responsive')
}