// =============task 2 ============

let score = 78;
let attendance = 82;
let cheatingFlag= false;


// ==========المنطق الاساسى ============
if(cheatingFlag ){
    document.write ("النتيجة: مستبعد بسبب الغش.");
}else if(attendance < 60 ){
    document.write ("النتيجة: راسب بسبب انخفاض الحضور.");
}else if(score >= 90){
    document.write ("الدرجة: A");
}else if(score >= 80){
    document.write ("الدرجة: B");
}else if(score >= 70){
    document.write ("الدرجة: C");
}else if(score >= 60){
    document.write ("الدرجة: D");
}else if(score < 60){
    document.write ("الدرجة: F");
};
document.write("<br><br>")
//  ========الشرط الاضافى =============

if(score>=70 && attendance>=60 && !cheatingFlag){
    document.write ("الحالة: مؤهل للتميز الأكاديمي.");
}else{
    document.write ("الحالة: غير مؤهل للتميز الأكاديمي.");
}
