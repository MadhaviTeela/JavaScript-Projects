const passwordBox = document.querySelector('.pwd');
const eyeImg = document.querySelector('.eye-img');

eyeImg.addEventListener('click',showPassword);

function showPassword(){
    if (passwordBox.type === 'text'){
      passwordBox.type = 'password';
      eyeImg.src = 'images/eye-open.png';
      
    }
    else{
      passwordBox.type = 'text';
      eyeImg.src = 'images/eye-close.png';
       
    }
}