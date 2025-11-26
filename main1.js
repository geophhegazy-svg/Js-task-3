// ==========task 1 ============
let age = 24;
let hasSecurityPass = true;
let isBlacklisted = false;
let clearanceLevel = 1;



// =======المنطق الاساسى ============

if (isBlacklisted) {
    document.write("تم رفض الدخول: المستخدم محظور");
} else if (age < 18 || !hasSecurityPass) {
    document.write("تم رفض الدخول: الشروط الاساسية غير مكتمله");
} else if (clearanceLevel >= 4) {
    document.write("تم السماح بالدخول:  صلاحية كامله");
    
}else if (clearanceLevel >= 2) {
    document.write("تم السماح بالدخول:  صلاحية محدوده");
}else if (clearanceLevel == 1) {
    document.write("تم السماح بالدخول:  صلاحية زائر فقط");
};


