const menuButton=document.querySelector(".menu");
const nav=document.querySelector("nav");
if(menuButton && nav){menuButton.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",opened?"true":"false")});}
const current=location.pathname.split("/").pop()||"index.html";
document.querySelectorAll("nav a").forEach(link=>{if(link.getAttribute("href")===current)link.classList.add("active");});
const form=document.querySelector("#bookingForm");
if(form){form.addEventListener("submit",event=>{event.preventDefault();const formData=new FormData(form);const name=(formData.get("name")||"Guest").trim();const kind=(formData.get("experience")||"enquiry").toLowerCase();const date=formData.get("date");const box=document.querySelector("#confirmation");box.textContent=`Thank you, ${name}. Your ${kind} enquiry${date?" for "+date:""} has been prepared. This demonstration does not send a real reservation.`;box.style.display="block";});}
