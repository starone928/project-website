 function compute(){
    let p, r, t, si, tamt;

    p=document.getElementById("pamt").value;
    t=document.getElementById("time").value;
    r=document.getElementById("roi").value;

    si=p*t*r/100;
    tamt=+p+ +si;

    intAmt.value="Intrest Amount "+si;
    totAmt.value="Total Amount "+tamt;
}