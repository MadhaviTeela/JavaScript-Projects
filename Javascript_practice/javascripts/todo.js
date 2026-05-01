const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
function addTask(){
  if(inputBox.value === ''){
    alert('You must write something!');
  } 
  else{
    let li = document.createElement('li');
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement('span');
    span.innerHTML = '\u00d7';
    li.appendChild(span);

    let image = document.createElement('img');
    image.setAttribute('src','images/unchecked.png');
    image.classList.add('image');
    li.prepend(image);

  }
  inputBox.value = '';
  // saveData();
}

listContainer.addEventListener('click',function(e){
  if(e.target.tagName === 'LI'){
     e.target.classList.toggle('checked');
     let img = e.target.querySelector('.image');
     if(img.getAttribute('src') === 'images/unchecked.png'){
      img.setAttribute('src','images/checked.png');
     }
     else{
      img.setAttribute('src','images/unchecked.png');
     }
     
    //  saveData();
  }
  else if(e.target.tagName === 'SPAN'){
    e.target.parentElement.remove();
    // saveData();
  }

},false);

inputBox.addEventListener('keydown',keyHandle);

function keyHandle(e){
   if(e.key === 'Enter'){
    addTask();
   }
}

function saveData(){
  localStorage.setItem('data',listContainer.innerHTML);

}
function showTask(){
  listContainer.innerHTML = localStorage.getItem('data');
}
// showTask();