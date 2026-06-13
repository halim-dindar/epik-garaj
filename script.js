
// 1. VERİ KAYNAĞI 

let currentAudio = null;

const cars = [
    {
        id: 1,
        name: "Nissan Skyline GT-R R34",
        year: 1999,
        engine: "2.6L Twin-Turbo I6",
        horsepower: "276 HP",
        description: "JDM efsanelerinden biri. 'Godzilla' lakaplı bu araç, hem pistte hem de sokaklarda bir ikon haline gelmiştir.",
        image: "images/r34.jpg",
        sound: "sounds/r34.mp3" 
    },
    {
        id: 2,
        name: "Shelby Mustang GT500 'Eleanor'",
        year: 1967,
        engine: "7.0L V8",
        horsepower: "355 HP",
        description: "Amerikan kas arabalarının (Muscle Car) zirvesi. 60 Saniye filmiyle ölümsüzleşmiş efsanevi tasarım.",
        image: "images/eleanor.jpg",
        sound: "sounds/eleanor.mp3" 
    },
    {
        id: 3,
        name: "Toyota Supra MK4",
        year: 1993,
        engine: "3.0L Twin-Turbo I6 (2JZ-GTE)",
        horsepower: "320 HP",
        description: "Modifiyeye olan yatkınlığı ve efsanevi 2JZ motoruyla bilinen, döneminin çok ötesinde bir başyapıt.",
        image: "images/supra.jpg",
        sound: "sounds/supra.mp3" 
    },
    {
        id: 4,
        name: "Porsche Carrera GT",
        year: 2004,
        engine: "5.7L Doğal Emişli V10",
        horsepower: "605 HP",
        description: "Otomotiv tarihinin en ikonik motor seslerinden birine sahiptir. Aslında Formula 1 yarışları için geliştirilen bu V10 motor, manuel vitesle birleşerek safkan bir mühendislik harikası sunar.",
        image: "images/carrera-gt.jpg",
        sound: "sounds/carrera-gt.mp3"
    },
    {
        id: 5,
        name: "Mercedes-Benz SLS AMG",
        year: 2010,
        engine: "6.2L Atmosferik V8 (M159)",
        horsepower: "563 HP",
        description: "Efsanevi 1954 model 300 SL 'Martı Kanat' (Gullwing) modelinin modern reenkarnasyonu. Devasa uzunluktaki kaputu, yukarı doğru açılan kapıları ve yeri titreten gür V8 motoruyla tam bir Alman şaheseri.",
        image: "images/sls-amg.jpg",
        sound: "sounds/sls-amg.mp3"
    },
    {
        id: 6,
        name: "Ferrari F40",
        year: 1987,
        engine: "2.9L Çift Turbolu V8",
        horsepower: "471 HP",
        description: "Enzo Ferrari'nin bizzat üretimini onayladığı son otomobil. Neredeyse hiçbir elektronik güvenlik veya konfor asistanı bulunmayan, tamamen karbon fiberden üretilmiş vahşi bir hız makinesi.",
        image: "images/f40.jpg",
        sound: "sounds/f40.mp3"
    },
    {
        id: 7,
        name: "Audi Sport Quattro S1 E2",
        year: 1985,
        engine: "2.1L Turbolu Sıralı 5",
        horsepower: "500+ HP",
        description: "Ralli tarihinin en tehlikeli ve efsanevi dönemi olan 'Grup B'nin canavarı. Dört çeker (Quattro) sisteminin öncüsü olan bu araç, kendine has 5 silindirli turbo ve 'wastegate' çatırdama sesiyle bilinir.",
        image: "images/quattro.jpg",
        sound: "sounds/quattro.mp3"
    },
    {
        id: 8,
        name: "Dodge Charger R/T",
        year: 1970,
        engine: "7.0L Hemi V8 (426)",
        horsepower: "425 HP",
        description: "Amerikan kas arabası (Muscle Car) kültürünün en hırçın temsilcilerinden. Dev ön ızgarası, gizli farları ve yeri titreten V8 homurtusuyla safkan bir güç makinesi. Fast & Furious (Hızlı ve Öfkeli) serisiyle tüm dünyada ölümsüzleşmiştir.",
        image: "images/charger.jpg",
        sound: "sounds/charger.mp3"
    },
    {
        id: 9,
        name: "Dodge Charger SRT Hellcat",
        year: 2020,
        engine: "6.2L Supercharged Hemi V8",
        horsepower: "717 HP",
        description: "Dört kapılı bir aile sedanı görünümünde olan bu araç, kaputunun altındaki süperşarjlı (supercharged) canavar sayesinde dünyanın en hızlı ve en güçlü seri üretim sedanlarından biridir. İvmelenirken çıkardığı o meşhur kompresör 'ıslığı' onun imza sesidir.",
        image: "images/charger-srt.jpg",
        sound: "sounds/charger-srt.mp3"
    },
    {
        id: 10,
        name: "Lexus LFA",
        year: 2010,
        engine: "4.8L V10 (1LR-GUE)",
        horsepower: "552 HP",
        description: "Bir otomobil değil, adeta tekerlekli bir enstrümandır. Toyota/Lexus mühendisleri bu aracın V10 motorunun sesini tasarlamak için Yamaha'nın müzik aletleri departmanıyla ortak çalışmıştır. Devir o kadar hızlı yükselir ki, analog ibreler hıza yetişemediği için tarihte ilk kez tamamen dijital bir kadran kullanılmıştır.",
        image: "images/lfa.jpg",
        sound: "sounds/lfa.mp3"
    },
    {
        id: 11,
        name: "Mazda RX-7 FD",
        year: 1992,
        engine: "1.3L Çift Turbolu Wankel (13B-REW)",
        horsepower: "255 HP",
        description: "İçten yanmalı motorların en sıradışı olanına sahiptir. Pistonların aşağı yukarı hareket etmesi yerine, üçgen şeklinde dönen rotorlarla (Rotary motor) çalışır. JDM kültürünün temel taşlarından biridir ve o meşhur ritmik 'Brap brap brap' rölanti sesiyle çok eşsizdir.",
        image: "images/rx7.jpg",
        sound: "sounds/rx7.mp3"
    },
    {
        id: 12,
        name: "Lamborghini Murciélago LP 670-4 SV",
        year: 2009,
        engine: "6.5L Atmosferik V12",
        horsepower: "661 HP",
        description: "Modern süper spor araçlar döneminin en hırçın İtalyan boğalarından biridir. Atmosferik (turbosuz) V12 motorun çıkardığı o saf, mekanik ve yırtıcı çığlık, otomobil dünyasının en ikonik seslerindendir.",
        image: "images/murcielago.jpg",
        sound: "sounds/murcielago.mp3"
    },
    {
        id: 13,
        name: "McLaren F1",
        year: 1992,
        engine: "6.1L Atmosferik V12 (BMW S70/2)",
        horsepower: "618 HP",
        description: "1990'larda üretilmesine rağmen uzun yıllar 'dünyanın en hızlı seri üretim aracı' rekorunu kırmıştır. Isı yalıtımı için motor khoğuşu saf altınla kaplıdır ve sürücü koltuğu Formula 1 araçlarındaki gibi tam ortadadır.",
        image: "images/mclaren-f1.jpg",
        sound: "sounds/mclaren-f1.mp3"
    },
    {
        id: 14,
        name: "Pagani Zonda R",
        year: 2009,
        engine: "6.0L Atmosferik V12 (AMG M120)",
        horsepower: "740 HP",
        description: "Tamamen karbon fiberden üretilmiş, kuralları hiçe sayan bir pist aracıdır. O kadar gürültülüdür ki, dünyadaki birçok yarış pistine çıkması ses sınırını aştığı için yasaklanmıştır. AMG yapımı V12 motorun sesi kulakları sağır eden vahşi bir çığlıktır.",
        image: "images/zonda.jpg",
        sound: "sounds/zonda.mp3"
    },
    {
        id: 15,
        name: "BMW M3 GTR (E46)",
        year: 2001,
        engine: "4.0L V8 (P60B40)",
        horsepower: "444 HP",
        description: "Otomobil ve oyun dünyasının tartışmasız en büyük ikonlarından biri. Özellikle 'düz dişli' (straight-cut) yarış şanzımanının çıkardığı o mekanik ıslık sesi ve V8 homurtusuyla efsaneleşmiştir.",
        image: "images/m3-gtr.jpg",
        sound: "sounds/m3-gtr.mp3"
    },
    {
        id: 16,
        name: "Koenigsegg Agera RS",
        year: 2015,
        engine: "5.0L Çift Turbolu V8",
        horsepower: "1160 HP",
        description: "İsveçli mühendislik dehası Christian von Koenigsegg'in şaheseri. Bir dönem dünyanın en hızlı seri üretim aracı rekorunu kıran bu hiper otomobil, tamamen karbon fiber gövdesi ve vahşi V8 sesiyle saf bir hız makinesidir.",
        image: "images/agera.jpg",
        sound: "sounds/agera.mp3"
    },
    {
        id: 17,
        name: "Aston Martin Valkyrie",
        year: 2021,
        engine: "6.5L Atmosferik V12 (Cosworth)",
        horsepower: "1140 HP",
        description: "Sokaklara inmiş gerçek bir Formula 1 aracı. Cosworth tarafından geliştirilen V12 motoru 11.100 devre kadar çıkarak eski nesil F1 araçlarının o tüyler ürperten çığlığını birebir yansıtır.",
        image: "images/valkyrie.jpg",
        sound: "sounds/valkyrie.mp3"
    },
    {
        id: 18,
        name: "Mercedes-Benz 300 SL Gullwing",
        year: 1954,
        engine: "3.0L Sıralı 6 (M198)",
        horsepower: "215 HP",
        description: "Otomotiv tarihinin ilk 'Süper Arabası' (Supercar) olarak kabul edilir. Yukarı doğru açılan efsanevi 'Martı Kanat' kapıları ve döneminin çok ötesindeki doğrudan yakıt enjeksiyonu teknolojisiyle paha biçilemez bir klasik lüks ikonudur.",
        image: "images/gullwing.jpg",
        sound: "sounds/gullwing.mp3"
    },
    {
        id: 19,
        name: "Ferrari 250 GTO",
        year: 1962,
        engine: "3.0L Colombo V12",
        horsepower: "296 HP",
        description: "Dünyanın en pahalı ve en çok arzu edilen klasik otomobili. Tarihte sadece 36 adet üretilen bu sanat eseri, Colombo V12 motorunun senfonik sesi ve kusursuz hatlarıyla otomotiv dünyasının zirvesini temsil eder.",
        image: "images/250gto.jpg",
        sound: "sounds/250gto.mp3"
    },
    {
        id: 20,
        name: "Bugatti Chiron",
        year: 2016,
        engine: "8.0L Dört Turbolu W16",
        horsepower: "1500 HP",
        description: "Mühendisliğin ve lüksün sınırlarını zorlayan bir hiper otomobil. 4 adet turboyla beslenen 16 silindirli devasa motoru, kalkış anında adeta bir savaş uçağını andıran derin ve gürültülü bir ses fırtınası koparır.",
        image: "images/chiron.jpg",
        sound: "sounds/chiron.mp3"
    },
    {
        id: 21,
        name: "McLaren P1",
        year: 2013,
        engine: "3.8L Çift Turbolu V8 Hibrit",
        horsepower: "903 HP",
        description: "Otomotiv dünyasının 'Kutsal Üçlüsü'nden biri. Fütüristik, uzaylıları andıran karanlık tasarımı ve elektrik motorunun anlık torkuyla birleşen turbo çatırdamaları onu durdurulamaz bir hiper otomobil yapar.",
        image: "images/mclaren-p1.jpg",
        sound: "sounds/mclaren-p1.mp3"
    },
    {
        id: 22,
        name: "Aston Martin DB5",
        year: 1964,
        engine: "4.0L Sıralı 6",
        horsepower: "282 HP",
        description: "James Bond'un efsanevi aracı. Saf karizma ve İngiliz zarafetinin simgesi. Garajımızdaki 'Old Money' (Eski Zenginlik) temasını taçlandıracak, lüksün ve gizemin en saf halini yansıtan paha biçilemez bir klasik.",
        image: "images/db5.jpg",
        sound: "sounds/db5.mp3"
    }
];

// 2. DOM SEÇİMLERİ

const gallery = document.getElementById('car-gallery');
const modal = document.getElementById('carModal');
const closeBtn = document.querySelector('.close-btn');
const soundBtn = document.getElementById('play-sound-btn');


// 3. DİNAMİK İÇERİK OLUŞTURMA 

function renderCars(arabalarListesi) {
    gallery.innerHTML = '';

    arabalarListesi.forEach(car => {
        const carCard = document.createElement('div');
        carCard.classList.add('car-card');
        
        carCard.innerHTML = `
            <img src="${car.image}" alt="${car.name}">
            <div class="car-info">
                <h3>${car.name}</h3>
            </div>
        `;

        carCard.addEventListener('click', () => openModal(car));
        gallery.appendChild(carCard);
    });
}

// 4. MODAL VE SES KONTROLÜ
// 
function openModal(car) {
    document.getElementById('modal-img').src = car.image;
    document.getElementById('modal-title').textContent = car.name;
    document.getElementById('modal-year').textContent = car.year;
    document.getElementById('modal-engine').textContent = car.engine;
    document.getElementById('modal-hp').textContent = car.horsepower;
    document.getElementById('modal-desc').textContent = car.description;

    soundBtn.onclick = () => {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        currentAudio = new Audio(car.sound);
        currentAudio.play();
    };

    modal.style.display = "flex";
}

function stopSound() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }
}

closeBtn.addEventListener('click', () => {
    modal.style.display = "none";
    stopSound(); 
});

window.addEventListener('click', (event) => {
    if (event.target === modal) {
        modal.style.display = "none";
        stopSound(); 
    }
});

renderCars(cars);


// 5. İSTEK VE ÖNERİ FORMU İŞLEMLERİ

const suggestionForm = document.getElementById('suggestion-form');
const successMessage = document.getElementById('success-message');

suggestionForm.addEventListener('submit', function(event) {
    event.preventDefault();
    suggestionForm.style.display = 'none';
    successMessage.style.display = 'block';

    setTimeout(() => {
        suggestionForm.reset(); 
        successMessage.style.display = 'none';
        suggestionForm.style.display = 'block';
    }, 4000);
});


// 
// 6. KARANLIK MOD (DARK MODE)
const themeBtn = document.getElementById('theme-btn');

themeBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    document.body.classList.toggle('dark-mode');
    
    if(document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = '☀️ Aydınlık Mod';
    } else {
        themeBtn.textContent = '🌙 Karanlık Mod';
    }
});


// 7. CANLI ARAMA ÇUBUĞU
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('input', (e) => {
    const arananKelime = e.target.value.toLowerCase();
    
    const filtrelenmisArabalar = cars.filter(car => 
        car.name.toLowerCase().includes(arananKelime)
    );
    
    renderCars(filtrelenmisArabalar);
});



// 8. SIRALAMA MENÜSÜ (SORT) 
const sortSelect = document.getElementById('sortSelect');

sortSelect.addEventListener('change', function() {
    let secilenSiralama = this.value;
    
    let siralanmisArabalar = [...cars];

    if (secilenSiralama === 'year-asc') {
        siralanmisArabalar.sort((a, b) => a.year - b.year);
    } else if (secilenSiralama === 'year-desc') {
        siralanmisArabalar.sort((a, b) => b.year - a.year);
    } else if (secilenSiralama === 'name-asc') {
        siralanmisArabalar.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderCars(siralanmisArabalar); 
});