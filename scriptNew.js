
// LAZY LOAD -------------------------------------------------

function observeElements(selector, observerName) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("loaded");
                obs.unobserve(entry.target);
            }
        });
    });

    document.querySelectorAll(selector).forEach(el => {
        observer.observe(el);
    });

    return observer;
}

const observer = observeElements(".icon");
const observer2 = observeElements(".link");
const observer3 = observeElements(".links");
const observer4 = observeElements(".entry-overlay");
const observer5 = observeElements(".date");
const observer6 = observeElements(".time");





// DURATION SLIDER -------------------------------------------------
 const durationValueMin = document.querySelector("#durationValueMin");
 const durationValueMax = document.querySelector("#durationValueMax");
 const durationSliderMin = document.querySelector("#durationSliderMin");
 const durationSliderMax = document.querySelector("#durationSliderMax");

 durationSliderMin.oninput = (()=>{
  let value = durationSliderMin.value;
  durationValueMin.textContent = value;
});
 durationSliderMax.oninput = (()=>{
  let value = durationSliderMax.value;
  durationValueMax.textContent = value;
});



// FLIP ORDER -------------------------------------------------

const wrappers = document.querySelectorAll('.timeline, .month-group, .date-group');

function flipOrder(){
    wrappers.forEach(parent =>{
        const arr = Array.from(parent.childNodes);
        arr.reverse();

        parent.append(...arr);
    })
}
document.getElementById("flipOrder").addEventListener("click", flipOrder);







// HIDE EMPTY DATES
let abc = document.getElementsByClassName(".month-group");
let breaker;

for(i = 0; i < abc.length; i++) {
    let children = abc[i].children;
  for(x = 0; x < children.length; x++) {
    let child = children[x];
    if(child.style.display != "none") {
        breaker = true;
    } else { breaker = false }
  }
  if(breaker == true) {continue}
  abc[i].style.display = "none"; // Comment out to see effect
}