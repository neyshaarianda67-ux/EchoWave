document.querySelector("form").addEventListener("submit",e=>{e.preventDefault();alert("Thank you! Your message has been sent.");});
const items=document.querySelectorAll("section");
function reveal(){items.forEach(el=>{const top=el.getBoundingClientRect().top;if(top<window.innerHeight-100)el.classList.add("active","reveal");});}
items.forEach(i=>i.classList.add("reveal"));
window.addEventListener("scroll",reveal);reveal();
