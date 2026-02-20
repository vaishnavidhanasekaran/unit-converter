function convert(){
    let value = document.getElementById("inputvalue").value;
    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let result;
    value = Number(value);
    if(from=="kg" && to=="g" ){
        result=value*1000;
    }
    else if(from=="km" && to=="m"){
        result=value*1000;
    }
    else if(from=="c" && to=="f"){
        result=(value*9/5)+32;
    }
    else if(from=="f" && to=="c"){
        result=(value-32)*5/9;
    }
    else{
        result="Invalid"
    }
    document.getElementById("result").value = result;
}