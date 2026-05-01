var success = document.querySelector('.success');
var error = document.querySelector('.error');
var invalid = document.querySelector('.invalid');



let toastBox = document.getElementById('toastBox');
  
let successMsg = '<i class="fa fa-circle-check"></i> Successfully submitted';
let errorMsg = '<i class="fa fa-circle-xmark"></i> Please fix the error!';
let invalidMsg = '<i class="fa fa-circle-exclamation"></i>Invalid input, check again';

function showToast(msg){
  let toast = document.createElement('div');
  toast.classList.add('toast');
  toast.innerHTML = msg;
  toastBox.appendChild(toast);
  if(msg.includes('error')){
    toast.classList.add('error');
  }
  if(msg.includes('Invalid')){
    toast.classList.add('invalid');
  }
  setTimeout(() => {
    toast.remove();
  },6000);
}


success.addEventListener('click',() => showToast(successMsg));
error.addEventListener('click',() => showToast(errorMsg));
invalid.addEventListener('click',() => showToast(invalidMsg));