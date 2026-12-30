
function sendEnquiry(productName) {

    const phoneNumber = "919759497904";

    const message =
        "Namaste Lokesh Prajapati ji!\n\n" +
        "Mujhe aapke product ke baare mein enquiry karni hai.\n\n" +
        "Product: " + productName + "\n\n" +
        "Please share product price and details.\n\n" +
        "Thank you!";

    const whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}
