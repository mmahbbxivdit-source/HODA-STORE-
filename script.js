function buy(item, price) {
    const phoneNumber = '+201013267516'; // رقم واتساب مع رمز الدولة
    const text = `مرحبا، أريد شراء ${item} بسعر ${price}`;
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
}