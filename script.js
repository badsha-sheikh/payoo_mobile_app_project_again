
const login_btn = document.getElementById('login_btn');
const user_number = 1234;
const user_pin= 1234;


login_btn.addEventListener('click', (e)=>{
    e.preventDefault()
    const input_number = document.getElementById('input_number').value;
const input_pin = document.getElementById('input_pin').value;
const input_number_convert = parseInt(input_number);
const input_pin_convert = parseInt(input_pin);
    if(input_number_convert === user_number && input_pin_convert === user_pin){
       window.location.href="home.html"
    }else{
        alert('invalid credintials');
        
    }
    console.log(input_number_convert)
    console.log(input_pin_convert)
})