// 1. Foydalanuvchidan ism va harfni so'raymiz
let ism = prompt("Ismingizni kiriting:");
let harf = prompt("Ismingizda borligini tekshirmoqchi bo'lgan harfni kiriting:");

// 2. Ikkala ma'lumotni ham kichik harfga o'tkazamiz (Case-insensitive qilish uchun)
let kichikIsm = ism.toLowerCase();
let kichikHarf = harf.toLowerCase();

// 3. includes() orqali tekshiramiz
if (kichikIsm.includes(kichikHarf)) {
    alert("Ha, '" + harf + "' harfi " + ism + " ismining ichida ishtirok etgan.");
} else {
    alert("Yo'q, '" + harf + "' harfi " + ism + " ismining ichida ishtirok etmagan.");
}