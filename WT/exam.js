let btn = document.getElementById("btn");
btn.addEventListener('click',function(){
  let p = document.getElementById("demo");
  p.innerHTML = 'Button Clicked!';
});
let inputItem = document.getElementById("inputItem");

function addItem(){
  const listItem = document.createElement('li');
  listItem.textContent = inputItem.value;
  const parent = document.getElementById('itemlist');
  parent.appendChild(listItem);
  inputItem.value = '';

  updateCount();

  listItem.addEventListener('click',function(){
    removeItem(listItem);
    
  });

}


function removeItem(item){
     item.parentNode.removeChild(item);
     updateCount();
}
function updateCount(){
  const count = document.getElementById('itemlist').children.length;
  document.getElementById('count').innerHTML = count;
}
inputItem.addEventListener('keypress',function(event){
  if (event.key == 'Enter'){
    addItem();
  }
});