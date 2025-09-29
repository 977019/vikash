let inout =document.getelementbyid ('INPUTBOX');
let buttons = document.queryselectorallnn
('button');
let string ="";
let arr = Array.from ( buttons);
arr.forEach( button =>{
    button.addEventListener('click', (e) =>{
        if(e.target.innerHTML == '=')
           {string = eval( string);
        Input.value = string;}


       else if (e)
         string += e.target.innerHtml;
        input.value = string ;


    })
})