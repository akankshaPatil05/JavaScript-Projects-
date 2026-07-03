const form = document.querySelector('form');

form.addEventListener('submit', function (e)
{
    e.preventDefault();
    const height = parseInt(document.querySelector('#height').value);
    const weight = parseInt(document.querySelector('#weight').value);
    const result = document.querySelector('#result');

    if (height === '' || height <=0 || isNaN(height)){
        result.innerHTML = `Please Give Valid Height ${height}`;
    }
   else  if (weight === '' || weight <=0 || isNaN(weight)){
        result.innerHTML = `Please Give Valid Weight ${weight}`;
    }
    else{
        const bmi = (weight/ ((height*height)/10000)).toFixed(2);
        result.innerHTML = `<span>${bmi}</span>`;
    
      if (bmi < 18.5) {
    result.innerHTML += `<br>Under Weight (less than 18.5)`;
}
else if (bmi >= 18.5 && bmi <= 24.9) {
    result.innerHTML += `<br>Normal Weight (18.5 - 24.9)`;
}
else {
    result.innerHTML += `<br>Over Weight (above 24.9)`;
}
    }
});