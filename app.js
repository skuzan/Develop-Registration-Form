/* ÖDEV - 1 ...................... */

const line = "\r\n";

let firstName = prompt("Adınızı giriniz...");
let lastName = prompt("Soyadınızı giriniz...");

const birthDayType = `Örnek: 1985 ${line} Doğum yılınızı giriniz... `
let birthDay = Number(prompt(birthDayType));

const hobbiesType = `Lütfen Hobilerini virgülle ayırınız. ${line} Örnek:  kitap okuma, yüzme, kodlama ${line} Hobilerinizi giriniz... `
let hobbies = (prompt(hobbiesType)); 

let hobbiesArray = hobbies.split(",");

let student = {
   ad: firstName,
   soyad: lastName,
   yas: 2025 - birthDay,
   hobiler: hobbiesArray,
   kayitYili: 2025
}

console.log(student);
console.log(JSON.stringify(student,null,2));

console.log("Hobiler Type: " + typeof hobbies);
console.log( "Yaş Type: " + typeof student.yas);

 



/* ÖDEV -2 ............................................ */ 

/* let a = [1, 2, 3];   // 'a' adında bir dizi oluşturuldu
let b = a;           // 'b', 'a' dizisinin kopyası değil, aynı referansa işaret ediyor

b.push(4);           // 'b' üzerinden 4 eklendi, ama 'a' da aynı belleği işaret ettiği için 'a' da değişir

let c = a;
c.push(5); //Yani hem 'a' hem 'b' hem de `c`aynı diziyi gösteriyor. 

let d =  [...a];
d.push(6);
console.log("a :" , a) // a: [1, 2, 3, 4 , 5 ]
console.log("b :" , b) // a: [1, 2, 3, 4 , 5 ]
console.log("c :" , c) // a: [1, 2, 3, 4 , 5 ]
console.log("d :" , d) // a: [1, 2, 3, 4 , 5 , 6 ] // Ama 'd' farklı diziyi gösteriyor. 

*/






/* ÖDEV-3 .................................... */

/* console.log(5 == "5");  // true → "==" tür dönüşümü yapar, string "5" sayıya çevrilir, 5 == 5 olur.

console.log(5 === "5"); // false → "===" hem değer hem tür karşılaştırır, number !== string.

console.log(null == undefined); // true → "==" karşılaştırmasında null ve undefined eşit kabul edilir.

console.log(null === undefined); // false → "===" türleri de kontrol eder, null !== undefined.

console.log([] == false); // true → [] boş array önce "" (boş string), sonra 0’a dönüşür. 0 == false → true.

console.log([] === false); // false → array (object) ve boolean farklı türler, strict eşitlik sağlanmaz.

*/






/*3- .......................................*/ 


 /* console.log(typeof null); // "object"

/* Neden böyle?
	•	JavaScript’in ilk sürümlerinde (1995’te) değerler tip etiketleri ile temsil ediliyordu.
	•	Bu tip etiketleri binary (ikili) sayı ile tutuluyordu.
	•	null için etiket 0 idi.
	•	Fakat object tipinin de işaretlemesi 0 olduğu için typeof null yanlışlıkla "object" döndürüyor.

 Neden düzeltilmedi?
	•	Bu hata ECMAScript standardına girdi ve geriye dönük uyumluluk (backward compatibility) için asla düzeltilmedi.
	•	Çünkü milyonlarca eski JavaScript kodu bozulurdu.

Doğru kontrol nasıl yapılmalı? */

/* let x = null;

console.log(typeof x);      // "object" (hata)
console.log(x === null);    // true  ✅ doğru yöntem     */







/* 4- ....................................................*/

/* let isim1 = "Ali";              // primitive string (ilkel tip)
let isim2 = new String("Ali");  // String nesnesi (object tip)
console.log(isim1 === isim2);   // false

console.log(typeof isim1); // "string"
console.log(typeof isim2); // "object"

console.log(isim1 == isim2); // true → çünkü == tür dönüşümü yapar
console.log(isim1 === isim2); // false → çünkü türler farklı */

/* Neden false?
	•	isim1 → primitive string → türü "string".
	•	isim2 → new String() ile oluşturulduğu için bir object (yani String wrapper nesnesi).
	•	=== operatörü hem değer hem tür karşılaştırır.
	•	"Ali" (primitive) ve String {"Ali"} (object) farklı türlerdir → false döner. 
    O yüzden primitive string kullanmak en iyi uygulamadır. new String() ile nesne yaratmaya genelde gerek yoktur. */










