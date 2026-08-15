let cartCount = 0;


// เพิ่มสินค้าลงตะกร้า

function addCart(productName) {

    cartCount++;

    updateCart();

    alert(
        "เพิ่ม " +
        productName +
        " ลงตะกร้าแล้ว"
    );
}


// อัปเดตจำนวนสินค้า

function updateCart() {

    const cart =
        document.querySelectorAll("#cartCount");

    cart.forEach(function(element) {

        element.textContent =
            cartCount;

    });

}


// แสดงตะกร้า

function showCart() {

    if (cartCount === 0) {

        alert(
            "ตอนนี้ยังไม่มีสินค้าในตะกร้า"
        );

    } else {

        alert(
            "มีสินค้าในตะกร้า " +
            cartCount +
            " ชิ้น"
        );

    }

}


// กรองสินค้า

function filterProducts(category) {

    const products =
        document.querySelectorAll(
            ".product-card"
        );


    products.forEach(function(product) {

        if (
            category === "all" ||
            product.dataset.category === category
        ) {

            product.style.display =
                "block";

        } else {

            product.style.display =
                "none";

        }

    });

}


// ฟอร์มติดต่อ

function sendMessage(event) {

    event.preventDefault();

    alert(
        "ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อ TechZone!"
    );

    event.target.reset();

}