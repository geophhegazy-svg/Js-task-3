let userType = "premium";
let purchaseAmount = 1200;
let hasCoupon = true;

// =======المنطق الاساسى ============
let discount = "";
switch (userType) {
    case "Guest":
        discount = (" لايوجد خصم");
        break;
//  ===========فى حالة نوع المعتاد============
    case "Regular":  
        if (purchaseAmount<=500 && hasCoupon) {
            discount = ("خصم 10%");
        }else if (purchaseAmount<=500 ) {
            discount = ("خصم 5%");
        }else if (purchaseAmount<=1000 && hasCoupon) {
            discount = ("خصم 20%");
        }else if (purchaseAmount<=1000 ) {
            discount = ("خصم 15%");
        }
        break;

        // ==========فى حالة نوع البريميوم============
    case "premium":
        if (purchaseAmount<=500 && hasCoupon) {
            discount = ("خصم 15%");
        }else if (purchaseAmount<=500 ) {
            discount = ("خصم 10%");
        }else if (purchaseAmount<=1000 && hasCoupon) {
            discount = ("خصم 20%");
        }else if (purchaseAmount<=1000 ) {
            discount = ("خصم 15%");
        }
        break;


    default:
        break;
};

document.write(discount)