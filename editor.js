const form=document.querySelector("form");
function updatePreview(){
 for(const output of document.querySelectorAll("[data-out]")){
  const name=output.dataset.out;
  let value=form.elements.namedItem(name).value.trim();
  if(name==="date"&&value){const date=new Date(value+"T12:00:00");value=date.toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});}
  if(name==="time"&&value){const [h,m]=value.split(":");value=(Number(h)%12||12)+":"+m+(Number(h)>=12?" pm":" am");}
  output.textContent=value;
  if(name==="first"||name==="second")output.style.fontSize=Math.min(10,115/Math.max(value.length,1))+"cqw";
 }
}
form.addEventListener("input",updatePreview);
form.addEventListener("reset",()=>requestAnimationFrame(updatePreview));
updatePreview();