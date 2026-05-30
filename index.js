const hours = document.getElementById('hours')
const minutes = document.getElementById('minutes')
const seconds = document.getElementById('seconds')
const para = document.querySelector('p')
const ampm = document.getElementById('ampm')



function clock(){
    let time = new Date();
    console.log(time.getHours())
    hours.textContent = String(time.getHours()).padStart('2',0)
    minutes.textContent =String(time.getMinutes()).padStart('2',0)
    seconds.textContent = String(time.getSeconds()).padStart('2',0)

    if (hours.textContent>=12){
        ampm.textContent = 'P.M'
    }
    else{
        ampm.textContent = 'A.M'
    }
    hours.textContent = hours.textContent%12;
    
}

setInterval(clock,1000)