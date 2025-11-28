

let score = Number(prompt("ادخل الدرجة من 0:100"));
let attendance = Number(prompt("ادخل نسبة الحضور")); 
let cheatingFlag = confirm("هل الطالب غش (لو نعم اضغط ok)");

if(cheatingFlag){
    console.log("النتيجة: مستبعد بسبب الغش.")
}

if(attendance<60){
    console.log("النتيجة: راسب بسبب انخفاض الحضور.")
}

if (score >= 90 && score <= 100) {
    console.log ("الدرجة=A");
} else if (score >= 80 && score <= 89) {
  console.log  ("الدرجة= B");
} else if (score >= 70 && score <= 79) {
   console.log ("الدرجة = C");
} else if (score >= 60 && score <= 69) {
   console.log ("الدرجة = D");
} else if (score < 60 && score >= 0) {
    console.log ("الدرجة = F");
} else {
  console.log  ("الدرجة غير صالحة"); 
}

if(score>=70 && attendance>=90){
    console.log(" مؤهل للتميز الأكاديمي")
}