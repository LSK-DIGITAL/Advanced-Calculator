let history = JSON.parse(localStorage.getItem("saveHistory")) || [];

loopThruArray();
function loopThruArray() {
  let list = "";
  for (let i = 0; i < history.length; i++) {
    let historyElement = history[i];
    let { name, Result } = historyElement;
    html = `<p id="historyParagraph" >
                  <span id="list-click" onclick="returnBackToCalculation()">
                  <span id="name">${name}</span>
                  <br>
                  <span id="Result">${Result}</span>
                  </span>
                      <i class="fas fa-times"  onclick="
                                              history.splice(${i},1)
                                              loopThruArray()
                                              setTimeout(getData,150)
                                              localStorage.setItem('saveHistory',JSON.stringify(history))
                                              
                                              "></i>  
                </p>`;
    list += html;
  }
  localStorage.setItem("save", list);
}

function returnBackToCalculation() {
  window.location.href = "scientific-calculator.html";
}

function getData() {
    if(history.length === 0){
       document.querySelector(".js-history").innerHTML =
      `<P class="EmptyHistory">
      
      <i class="fas fa-book-open"></i>
      <br>
      Nothing To Show Yet</p>`}
 
   else{ document.querySelector(".js-history").innerHTML =
    localStorage.getItem("save");}
}
getData();
function clearData() {
  localStorage.clear("save");

  getData();
}
function popUp() {
  document.querySelector(".popUp").classList.add("showpopUp");
  document.querySelector(".blurbg").classList.add("bg");
}
function erase() {
  if (document.querySelector(".eraseBtn").value === "Erase") {
    clearData();
    document.querySelector(".popUp").classList.remove("showpopUp");
    document.querySelector(".blurbg").classList.remove("bg");
  }
}

function cancel() {
  if (document.querySelector(".cancelBtn").innerHTML === "Cancel") {
    document.querySelector(".popUp").classList.remove("showpopUp");
    document.querySelector(".blurbg").classList.remove("bg");
  }
}
