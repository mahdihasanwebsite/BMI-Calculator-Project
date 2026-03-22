let height = document.querySelector('.height');
let weight = document.querySelector('.weight');
let btn    = document.querySelector('.btn');
let result    = document.querySelector('.result');
let score    = document.querySelector('.score');



btn.addEventListener('click', function(){
    let newHeight = parseFloat(height.value);  //! String jeno na hoy sudhu number  hoy er jonno parseFloat newa
    let newWeight = parseFloat(weight.value);
    newHeight = newHeight / 100;  //! mitter a convide korar jonno 100 diye vhag kora hoyce
    let scrHeight = newHeight * newHeight;

    let bmi = newWeight / scrHeight;
    score.textContent = bmi.toFixed(2)  //! dosomiker por jeno 2 ghor ase er jonno toFixed bebohar kora holo
    result.style.display = 'inline-block'
    
  
    if(!newHeight || !newWeight){
    alert("Enter valid data");
    return;
}

   if(bmi < 18.5){
    score.style.background = 'orange'   // Underweight
    }
    else if (bmi < 24.9){
        score.style.background = '#32ff7e'  // Normal (green)
    }
    else{
        score.style.background = '#ff3838'  // Overweight (red)
    }

    })


let form = document.querySelector('.form');

form.addEventListener('submit', function(e){
    e.preventDefault()
})