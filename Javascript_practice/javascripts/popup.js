let popup = document.getElementById('popup');

function openPopup(){
  popup.classList.add('open-popup');
}

function closePopup(){
  popup.classList.remove('open-popup');
}

let sbtn = document.querySelector('.submit-btn');
let okbtn = document.querySelector('.ok-btn');
sbtn.addEventListener('click',openPopup);
okbtn.addEventListener('click',closePopup);