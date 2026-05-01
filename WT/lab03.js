let x = document.querySelector('.dbirth');
    
    x.addEventListener('change',findAge);
    function findAge(){
      var currentDate = new Date();
      var year = currentDate.getFullYear();
      var month = currentDate.getMonth() + 1;
      var day = currentDate.getDate();
      let dob = new Date(x.value);
      let d = year - dob.getFullYear();
      const m = month - dob.getMonth();
      if(m < 0 || (m === 0 && day < dob.getDate())){
        d--;
      }
      console.log(d);
      document.querySelector('.age-field').value = d;
      // return d;
    }
    
    let password = document.querySelector('.password-input');
    password.addEventListener('input',validation);
    function validation(){
      let pwd = password.value;
      let error = '';
      if(pwd.length < 8){
          error += "<span>&#9758;</span>Password should contain atleast 8 characters<br>";
       }
      if(!pwd.match(/[a-z]/g)){
          error +=  "<span>&#9758;</span>Password should contain lower case letters<br>";
      }
      if(!pwd.match(/[A-Z]/g)){
          error +=  "<span>&#9758;</span>Password should contain upper case letters<br>";
      }
      if(!pwd.match(/[0-9]/g)){
          error += "<span>&#9758;</span>Password should contain digits<br>";
      }
      if(!pwd.match(/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/g)){
          error +=  "<span>&#9758;</span>Password should contain special characters<br>";
      }
      document.querySelector('.pwd-para').innerHTML
      = error;
    }
    function blurring(){
      if(password.value === null)
      document.querySelector('.pwd-para').innerHTML = '';
    }
    
    const userNames = ['madhaviteela','jhansithanuj','Bhagyavd','gpoojitha'];
    let y = document.querySelector('.user');
    y.addEventListener('input',userName);
    function userName(){
      let newName = y.value;
      let i = 0;
      let c = false;
      for(i = 0; i < userNames.length;i++){
        if(newName === userNames[i]){
          c = true;
        }
      }
      if(c){
        document.querySelector('.msg').innerHTML =`<span class="error">&#10060;</span> ${newName} already exists.Try any other!<span class='emoji'>&#9785</span>`;
      }
      else{
        userNames.push(newName);
        document.querySelector('.msg').innerHTML = '';
      }
    }