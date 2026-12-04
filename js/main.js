const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
  //alert("마우스 올라왔음");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
