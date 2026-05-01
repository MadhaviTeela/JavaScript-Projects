const passwordBox = document.getElementById('password');
const length = 12;
const upperCase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowerCase = 'abcdefghijklmnopqrstuvwxyz';
const number = '0123456789';
const specialSymbol = '@#$%^&*()_+|}{[]></-=';

const allChars = upperCase + lowerCase + number + specialSymbol;

function createPassword(){
  let password = '';
  password += upperCase[Math.floor(Math.random()*upperCase.length)]; 

  password += lowerCase[Math.floor(Math.random()*lowerCase.length)];

  password += number[Math.floor(Math.random()*number.length)];

  password += specialSymbol[Math.floor(Math.random()*specialSymbol.length)]; 

  while (password.length < length){
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  passwordBox.value = password;
}

let generateBtn = document.querySelector('.gp');
generateBtn.addEventListener('click',createPassword);


function copyPassword(){
  passwordBox.select();
  document.execCommand('copy');
}

let copy = document.querySelector('.copy-img');
copy.addEventListener('click',copyPassword);