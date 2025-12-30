function demo() {
   // console.log("hello");
   return "hello"
}
console.log(demo);
demo()
console.log(demo());




let x = document.getElementById("getdate");
// x.addEventListener("click", function () {
//   alert(Date());
// });


x.onclick = function () {
  alert(Date());
};