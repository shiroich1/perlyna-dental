// ===================== ДАНІ =====================

let photo = 'https://images.unsplash.com/photo-';

// послуги
let services = [
    { cat: 'ther', name: 'Лікування карієсу', text: 'Світлова пломба з анестезією. Колір підбираємо під ваш зуб, тому пломбу не видно.', price: 1200, img: photo + '1606811971618-4486d14f3f99?w=600&q=70' },
    { cat: 'ther', name: 'Лікування каналів', text: 'Лікування пульпіту під мікроскопом. Знімок до і після входить у ціну.', price: 2800, img: photo + '1606811856475-5e6fcdc6e509?w=600&q=70' },
    { cat: 'ther', name: 'Професійна гігієна', text: 'Ультразвук, Air Flow, полірування та фторування. Займає приблизно годину.', price: 1500, img: photo + '1771442873038-dda05b6ca447?w=600&q=70' },
    { cat: 'surg', name: 'Видалення зуба', text: 'Просте і складне видалення, зуби мудрості. Робимо під хорошою анестезією.', price: 900, img: photo + '1657470179447-0f5aa16daa91?w=600&q=70' },
    { cat: 'surg', name: 'Імплантація', text: 'Імпланти Osstem та Straumann. Спочатку 3D-знімок і планування на комп\'ютері.', price: 18000, img: photo + '1593022356769-11f762e25ed9?w=600&q=70' },
    { cat: 'surg', name: 'Синус-ліфтинг', text: 'Нарощування кістки у верхній щелепі, якщо її не вистачає для імпланта.', price: 12000, img: photo + '1771442873035-474765b40ac6?w=600&q=70' },
    { cat: 'orth', name: 'Брекети', text: 'Металеві та керамічні брекет-системи. Лікування триває від 1 до 2 років.', price: 16000, img: photo + '1600170311833-c2cf5280ce49?w=600&q=70' },
    { cat: 'orth', name: 'Елайнери', text: 'Прозорі капи замість брекетів. Майже непомітні, знімаються під час їжі.', price: 45000, img: photo + '1564420228450-d9a5bc8d6565?w=600&q=70' },
    { cat: 'kids', name: 'Лікування молочних зубів', text: 'Спокійно, з мультиками. Перший візит — просто знайомство з лікарем.', price: 800, img: photo + '1728342057953-94bfad8f0e7e?w=600&q=70' },
    { cat: 'kids', name: 'Герметизація фісур', text: 'Захищаємо жувальні зуби дитини від карієсу. Швидко і зовсім не боляче.', price: 500, img: photo + '1588776814546-daab30f310ce?w=600&q=70' },
    { cat: 'esth', name: 'Відбілювання ZOOM', text: 'Зуби світліші до 8 тонів за один візит. Перед процедурою обов\'язкова чистка.', price: 7500, img: photo + '1677026010083-78ec7f1b84ed?w=600&q=70' },
    { cat: 'esth', name: 'Вініри E-max', text: 'Тонкі керамічні накладки, які змінюють форму і колір зубів на 15+ років.', price: 14000, img: photo + '1777445826358-f95518f49b44?w=600&q=70' }
];

let catNames = {
    ther: 'Терапія',
    surg: 'Хірургія',
    orth: 'Ортодонтія',
    kids: 'Дитяча',
    esth: 'Естетика'
};

// прайс
let prices = [
    { group: 'Діагностика', items: [
        ['Консультація та огляд', 0],
        ['Прицільний знімок', 200],
        ['Панорамний знімок (ОПТГ)', 450],
        ['3D-томографія (КТ) щелепи', 1100]
    ]},
    { group: 'Терапія', items: [
        ['Пломба при поверхневому карієсі', 1200],
        ['Пломба при глибокому карієсі', 1600],
        ['Лікування 1 каналу', 1400],
        ['Лікування 3 каналів під мікроскопом', 3900],
        ['Професійна гігієна', 1500],
        ['Анестезія', 250]
    ]},
    { group: 'Хірургія', items: [
        ['Видалення простого зуба', 900],
        ['Видалення зуба мудрості', 2200],
        ['Імплант Osstem (Корея)', 18000],
        ['Імплант Straumann (Швейцарія)', 32000],
        ['Синус-ліфтинг', 12000]
    ]},
    { group: 'Ортопедія', items: [
        ['Металокерамічна коронка', 4500],
        ['Коронка з цирконію', 9500],
        ['Вінір E-max', 14000]
    ]},
    { group: 'Ортодонтія', items: [
        ['Металеві брекети (1 щелепа)', 16000],
        ['Керамічні брекети (1 щелепа)', 24000],
        ['Елайнери (курс)', 45000]
    ]},
    { group: 'Дитяча стоматологія', items: [
        ['Лікування молочного зуба', 800],
        ['Видалення молочного зуба', 500],
        ['Герметизація фісури (1 зуб)', 500]
    ]},
    { group: 'Естетика', items: [
        ['Відбілювання ZOOM 4', 7500],
        ['Домашнє відбілювання (капи + гель)', 3800]
    ]}
];

let doctors = [
    { name: 'Ірина Ковальчук', pos: 'Головний лікар, терапевт', exp: 18, color: '#0b4f6c' },
    { name: 'Андрій Мельник', pos: 'Хірург-імплантолог', exp: 14, color: '#ff6b5a' },
    { name: 'Олена Бондар', pos: 'Ортодонт', exp: 11, color: '#3f8fae' },
    { name: 'Максим Ткаченко', pos: 'Ортопед', exp: 9, color: '#e9503f' },
    { name: 'Наталія Шевчук', pos: 'Дитячий стоматолог', exp: 8, color: '#2e7d8f' },
    { name: 'Дмитро Савчук', pos: 'Ендодонтист', exp: 7, color: '#d4604f' },
    { name: 'Юлія Литвин', pos: 'Гігієніст', exp: 6, color: '#5a9cb6' },
    { name: 'Сергій Поліщук', pos: 'Пародонтолог', exp: 10, color: '#083a50' }
];

let reviews = [
    { name: 'Марина К.', date: 'листопад 2026', text: 'Дуже боялася лікувати зуби, відкладала роками. Ірина Олександрівна все пояснила, зробила укол так, що я навіть не відчула. Тепер ходжу тільки сюди.' },
    { name: 'Олександр', date: 'жовтень 2026', text: 'Ставив імплант у Андрія Мельника. Все чітко по плану, ціна не змінилась від тієї, що назвали на консультації. Рекомендую.' },
    { name: 'Тетяна, мама Софійки', date: 'вересень 2026', text: 'Донечці 5 років, лікували два зубки. Наталія дуже терпляча, дитина вийшла з кабінету з наліпкою і посмішкою)' },
    { name: 'Віктор П.', date: 'серпень 2026', text: 'Зручно що можна записатися онлайн і передзвонили через 10 хвилин. Чистку зробили якісно, зуби аж світяться.' }
];

let questions = [
    ['Чи боляче лікувати зуби?', 'Ні. Ми використовуємо сучасну анестезію, а перед уколом наносимо знеболювальний гель, тому навіть сам укол майже не відчувається. Для тих, хто дуже боїться, є лікування під седацією.'],
    ['Скільки коштує перший візит?', 'Консультація з оглядом і планом лікування безкоштовна. Якщо потрібен знімок, він оплачується окремо (від 200 грн).'],
    ['З якого віку можна приводити дитину?', 'Вперше — коли з\'явились перші зуби, приблизно в 1 рік. Це візит-знайомство, щоб дитина не боялась лікаря.'],
    ['Чи можна оплатити частинами?', 'Так, на імплантацію, брекети та вініри є розстрочка без переплат на 6 або 10 місяців.'],
    ['Що робити, якщо болить зуб у вихідний?', 'Телефонуйте +38 (067) 412-58-36. У неділю з 10:00 до 14:00 працює черговий лікар для гострого болю.'],
    ['Яка гарантія на лікування?', 'На пломби — 1 рік, на коронки — 3 роки, на імпланти — 5 років, якщо ви проходите профогляд раз на пів року.']
];


// ===================== МЕНЮ =====================

let burger = document.getElementById('burger');
let menu = document.getElementById('menu');

burger.onclick = function () {
    menu.classList.toggle('open');
    burger.classList.toggle('open');
};

// закриваю меню коли клікнули на пункт (для телефона)
let menuLinks = document.querySelectorAll('.menu a');
for (let i = 0; i < menuLinks.length; i++) {
    menuLinks[i].addEventListener('click', function () {
        menu.classList.remove('open');
        burger.classList.remove('open');
    });
}

let header = document.querySelector('.header');
let toTop = document.getElementById('toTop');

window.addEventListener('scroll', function () {
    // тінь у шапки
    if (window.scrollY > 10) {
        header.classList.add('shadow');
    } else {
        header.classList.remove('shadow');
    }

    // кнопка нагору
    if (window.scrollY > 600) {
        toTop.classList.add('show');
    } else {
        toTop.classList.remove('show');
    }

    // підсвітка пункту меню
    let sections = document.querySelectorAll('section[id]');
    sections.forEach(function (sec) {
        let top = sec.offsetTop - 120;
        let bottom = top + sec.offsetHeight;
        let link = document.querySelector('.menu a[href="#' + sec.id + '"]');
        if (!link) return;
        if (window.scrollY >= top && window.scrollY < bottom) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

toTop.onclick = function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};


// ===================== ПОСЛУГИ =====================

let servicesList = document.getElementById('servicesList');

function formatPrice(n) {
    if (n === 0) return 'безкоштовно';
    return n.toLocaleString('uk-UA') + ' грн';
}

function showServices(cat) {
    let html = '';
    for (let s of services) {
        if (cat !== 'all' && s.cat !== cat) continue;
        html += `
            <div class="service-card">
                <img src="${s.img}" alt="${s.name}" loading="lazy">
                <div class="service-body">
                    <span class="service-cat">${catNames[s.cat]}</span>
                    <h3>${s.name}</h3>
                    <p>${s.text}</p>
                    <div class="service-bottom">
                        <span class="service-price">від ${formatPrice(s.price)}</span>
                        <button class="service-btn" data-name="${s.name}">Записатися &rarr;</button>
                    </div>
                </div>
            </div>`;
    }
    servicesList.innerHTML = html;
}

showServices('all');

// вкладки
let tabs = document.querySelectorAll('.tab');
tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        showServices(tab.dataset.cat);
    });
});

// кнопка записатися в картці
servicesList.addEventListener('click', function (e) {
    if (e.target.classList.contains('service-btn')) {
        goToForm(e.target.dataset.name, null);
    }
});


// ===================== ЦІНИ + КАЛЬКУЛЯТОР =====================

let priceTable = document.getElementById('priceTable');
let searchInput = document.getElementById('search');
let selected = []; // що вибрано в калькуляторі

function showPrices() {
    let query = searchInput.value.toLowerCase().trim();
    let html = '';
    let count = 0;

    prices.forEach(function (group) {
        let found = group.items.filter(item => item[0].toLowerCase().includes(query));
        if (found.length === 0) return;

        html += `<tr class="group"><td colspan="3">${group.group}</td></tr>`;

        found.forEach(function (item) {
            let name = item[0];
            let price = item[1];
            let isAdded = selected.some(s => s.name === name);
            html += `<tr>
                <td>${name}</td>
                <td>${price === 0 ? 'безкоштовно' : price.toLocaleString('uk-UA')}</td>
                <td><button class="add-btn ${isAdded ? 'added' : ''}" data-name="${name}" data-price="${price}">${isAdded ? '&#10003;' : '+'}</button></td>
            </tr>`;
            count++;
        });
    });

    priceTable.innerHTML = html;
    document.getElementById('notFound').style.display = count === 0 ? 'block' : 'none';
}

showPrices();
searchInput.addEventListener('input', showPrices);

priceTable.addEventListener('click', function (e) {
    let btn = e.target.closest('.add-btn');
    if (!btn) return;

    let name = btn.dataset.name;
    let index = selected.findIndex(s => s.name === name);

    if (index === -1) {
        selected.push({ name: name, price: Number(btn.dataset.price) });
    } else {
        selected.splice(index, 1); // якщо вже є - прибираємо
    }

    showPrices();
    updateCalc();
});

function updateCalc() {
    let list = document.getElementById('calcList');
    list.innerHTML = '';

    if (selected.length === 0) {
        list.innerHTML = '<li class="empty">Поки нічого не вибрано</li>';
    }

    let sum = 0;
    selected.forEach(function (item) {
        list.innerHTML += `<li><span>${item.name}</span><b>${formatPrice(item.price)}</b></li>`;
        sum += item.price;
    });

    // знижка 10% якщо сума від 10000
    let sale = document.getElementById('sale');
    if (sum >= 10000) {
        sum = Math.round(sum * 0.9);
        sale.style.display = 'block';
    } else {
        sale.style.display = 'none';
    }

    document.getElementById('total').textContent = sum.toLocaleString('uk-UA') + ' грн';
}

updateCalc();

document.getElementById('clearCalc').onclick = function () {
    selected = [];
    showPrices();
    updateCalc();
};

// переносимо вибрані послуги в коментар
document.getElementById('calcBook').onclick = function () {
    if (selected.length > 0) {
        let names = selected.map(s => s.name);
        document.getElementById('comment').value = 'Цікавлять: ' + names.join(', ');
    }
};


// ===================== ЛІКАРІ =====================

let doctorsList = document.getElementById('doctorsList');

doctors.forEach(function (doc) {
    let parts = doc.name.split(' ');
    let initials = parts[0][0] + parts[1][0];

    doctorsList.innerHTML += `
        <div class="doctor">
            <div class="doctor-photo" style="background:${doc.color}">${initials}</div>
            <h3>${doc.name}</h3>
            <p class="doctor-pos">${doc.pos}</p>
            <p class="doctor-exp">Досвід ${doc.exp} років</p>
            <button class="btn btn-outline btn-small" data-doc="${doc.name}">Записатися</button>
        </div>`;
});

doctorsList.addEventListener('click', function (e) {
    if (e.target.dataset.doc) {
        goToForm(null, e.target.dataset.doc);
    }
});


// ===================== ВІДГУКИ (слайдер) =====================

let currentReview = 0;
let reviewBox = document.getElementById('reviewBox');
let dots = document.getElementById('dots');

for (let i = 0; i < reviews.length; i++) {
    dots.innerHTML += `<button data-i="${i}" aria-label="Відгук ${i + 1}"></button>`;
}

function showReview(i) {
    // щоб по колу
    if (i < 0) i = reviews.length - 1;
    if (i >= reviews.length) i = 0;
    currentReview = i;

    let r = reviews[i];
    reviewBox.innerHTML = `
        <div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        <p class="text">«${r.text}»</p>
        <div class="author">${r.name}</div>
        <div class="date">${r.date}</div>`;

    // перезапуск анімації
    reviewBox.classList.remove('fade');
    void reviewBox.offsetWidth;
    reviewBox.classList.add('fade');

    let allDots = dots.querySelectorAll('button');
    allDots.forEach(d => d.classList.remove('active'));
    allDots[i].classList.add('active');
}

showReview(0);

document.getElementById('prevReview').onclick = function () { showReview(currentReview - 1); resetAuto(); };
document.getElementById('nextReview').onclick = function () { showReview(currentReview + 1); resetAuto(); };

dots.addEventListener('click', function (e) {
    if (e.target.dataset.i) {
        showReview(Number(e.target.dataset.i));
        resetAuto();
    }
});

// автоперемикання кожні 7 сек
let autoSlide = setInterval(() => showReview(currentReview + 1), 7000);
function resetAuto() {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => showReview(currentReview + 1), 7000);
}


// ===================== FAQ =====================

let faqList = document.getElementById('faqList');

questions.forEach(function (q) {
    faqList.innerHTML += `
        <div class="faq-item">
            <button class="faq-question">${q[0]}</button>
            <div class="faq-answer"><p>${q[1]}</p></div>
        </div>`;
});

faqList.addEventListener('click', function (e) {
    let btn = e.target.closest('.faq-question');
    if (!btn) return;

    let item = btn.parentElement;
    let answer = item.querySelector('.faq-answer');
    let wasOpen = item.classList.contains('open');

    // спочатку закриваємо всі
    document.querySelectorAll('.faq-item').forEach(function (el) {
        el.classList.remove('open');
        el.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (!wasOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
    }
});


// ===================== ФОРМА ЗАПИСУ =====================

let form = document.getElementById('form');
let nameInput = document.getElementById('name');
let phoneInput = document.getElementById('phone');
let dateInput = document.getElementById('date');
let serviceSelect = document.getElementById('service');
let doctorSelect = document.getElementById('doctor');
let timesBox = document.getElementById('times');
let selectedTime = '';

// заповнюю списки
services.forEach(s => serviceSelect.innerHTML += `<option>${s.name}</option>`);
doctors.forEach(d => doctorSelect.innerHTML += `<option>${d.name}</option>`);

function goToForm(service, doctor) {
    if (service) serviceSelect.value = service;
    if (doctor) doctorSelect.value = doctor;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => nameInput.focus({ preventScroll: true }), 700);
}

// дата у форматі 2026-12-15 (toISOString не підходить бо там UTC)
function toDateString(d) {
    let month = d.getMonth() + 1;
    let day = d.getDate();
    if (month < 10) month = '0' + month;
    if (day < 10) day = '0' + day;
    return d.getFullYear() + '-' + month + '-' + day;
}

let today = new Date();
let maxDate = new Date();
maxDate.setMonth(maxDate.getMonth() + 2);
dateInput.min = toDateString(today);
dateInput.max = toDateString(maxDate);

// маска для телефону
phoneInput.addEventListener('focus', function () {
    if (phoneInput.value === '') phoneInput.value = '+38 (0';
});

phoneInput.addEventListener('input', function () {
    let digits = phoneInput.value.replace(/\D/g, '');
    if (digits.startsWith('38')) digits = digits.substring(2);
    digits = digits.substring(0, 10);

    let result = '+38';
    if (digits.length > 0) result += ' (' + digits.substring(0, 3);
    if (digits.length >= 3) result += ')';
    if (digits.length > 3) result += ' ' + digits.substring(3, 6);
    if (digits.length > 6) result += '-' + digits.substring(6, 8);
    if (digits.length > 8) result += '-' + digits.substring(8, 10);

    phoneInput.value = result;
});

// зайняті години (типу вже хтось записаний) - рахуються від дати,
// щоб для одного дня завжди були ті самі
function getBusyTimes(date) {
    let num = Number(date.replaceAll('-', '')) % 997;
    let busy = [];
    for (let i = 0; i < 4; i++) {
        num = (num * 37 + 11) % 997;
        busy.push(num % 20);
    }
    return busy;
}

function showTimes() {
    selectedTime = '';
    let value = dateInput.value;

    if (!value) {
        timesBox.innerHTML = '<p>Спочатку оберіть дату</p>';
        return;
    }

    let dayOfWeek = new Date(value + 'T00:00').getDay();
    if (dayOfWeek === 0) {
        timesBox.innerHTML = '<p>У неділю ми не працюємо, оберіть інший день</p>';
        return;
    }

    // пн-пт з 8 до 20, субота з 9 до 16
    let start = 8, end = 20;
    if (dayOfWeek === 6) {
        start = 9;
        end = 16;
    }

    let busy = getBusyTimes(value);
    let now = new Date();
    let isToday = value === toDateString(now);
    let nowMinutes = now.getHours() * 60 + now.getMinutes();

    let html = '';
    let n = 0;
    for (let h = start; h < end; h++) {
        for (let m of [0, 30]) {
            let time = h + ':' + (m === 0 ? '00' : '30');
            // сьогодні можна записатися мінімум за годину
            let disabled = busy.includes(n) || (isToday && h * 60 + m < nowMinutes + 60);
            html += `<button type="button" data-time="${time}" ${disabled ? 'disabled' : ''}>${time}</button>`;
            n++;
        }
    }
    timesBox.innerHTML = html;
}

showTimes();
dateInput.addEventListener('change', showTimes);

timesBox.addEventListener('click', function (e) {
    let btn = e.target;
    if (btn.tagName !== 'BUTTON' || btn.disabled) return;

    timesBox.querySelectorAll('button').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedTime = btn.dataset.time;
    document.getElementById('timeError').textContent = '';
});

function showError(input, text) {
    let field = input.parentElement;
    field.querySelector('.error').textContent = text;
    if (text) {
        field.classList.add('invalid');
    } else {
        field.classList.remove('invalid');
    }
}

function checkForm() {
    let ok = true;

    if (nameInput.value.trim().length < 2) {
        showError(nameInput, 'Введіть ваше ім\'я');
        ok = false;
    } else {
        showError(nameInput, '');
    }

    let phoneDigits = phoneInput.value.replace(/\D/g, '');
    if (phoneDigits.length !== 12) {
        showError(phoneInput, 'Номер має бути у форматі +38 (0XX) XXX-XX-XX');
        ok = false;
    } else {
        showError(phoneInput, '');
    }

    if (!dateInput.value) {
        showError(dateInput, 'Оберіть дату');
        ok = false;
    } else if (dateInput.value < dateInput.min) {
        showError(dateInput, 'Ця дата вже минула');
        ok = false;
    } else {
        showError(dateInput, '');
    }

    if (dateInput.value && !selectedTime) {
        document.getElementById('timeError').textContent = 'Оберіть вільний час';
        ok = false;
    }

    if (!document.getElementById('agree').checked) {
        document.getElementById('agreeError').textContent = 'Потрібна ваша згода';
        ok = false;
    } else {
        document.getElementById('agreeError').textContent = '';
    }

    return ok;
}

// коли людина виправляє - прибираю помилку
nameInput.addEventListener('input', () => showError(nameInput, ''));
phoneInput.addEventListener('input', () => showError(phoneInput, ''));
dateInput.addEventListener('change', () => showError(dateInput, ''));

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!checkForm()) {
        let firstError = form.querySelector('.invalid, .error:not(:empty)');
        if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
    }

    let visit = {
        id: Date.now(),
        name: nameInput.value.trim(),
        phone: phoneInput.value,
        service: serviceSelect.value,
        doctor: doctorSelect.value,
        date: dateInput.value,
        time: selectedTime
    };

    // зберігаю в localStorage
    let visits = getVisits();
    visits.push(visit);
    localStorage.setItem('visits', JSON.stringify(visits));

    let dateText = new Date(visit.date + 'T00:00').toLocaleDateString('uk-UA', {
        weekday: 'long', day: 'numeric', month: 'long'
    });

    document.getElementById('modalText').textContent =
        visit.name + ', ви записані на «' + visit.service + '» — ' + dateText + ' о ' + visit.time +
        '. Адміністратор зателефонує на номер ' + visit.phone + ' для підтвердження.';
    openModal();

    form.reset();
    showTimes();
    showVisits();
});


// ===================== МОЇ ЗАЯВКИ =====================

function getVisits() {
    try {
        return JSON.parse(localStorage.getItem('visits')) || [];
    } catch (err) {
        return [];
    }
}

// щоб не можна було вставити html через ім'я і тд
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function showVisits() {
    let visits = getVisits();
    let block = document.getElementById('myVisits');
    let list = document.getElementById('visitsList');

    if (visits.length === 0) {
        block.style.display = 'none';
        return;
    }

    block.style.display = 'block';
    list.innerHTML = '';
    visits.forEach(function (v) {
        let d = new Date(v.date + 'T00:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'short' });
        list.innerHTML += `<li>
            <span>${d}, ${escapeHtml(v.time)} — ${escapeHtml(v.service)}</span>
            <button data-id="${v.id}">Скасувати</button>
        </li>`;
    });
}

showVisits();

document.getElementById('visitsList').addEventListener('click', function (e) {
    if (e.target.tagName !== 'BUTTON') return;
    let id = Number(e.target.dataset.id);
    let visits = getVisits().filter(v => v.id !== id);
    localStorage.setItem('visits', JSON.stringify(visits));
    showVisits();
});


// ===================== МОДАЛКА =====================

let modal = document.getElementById('modal');

function openModal() {
    modal.classList.add('show');
}

function closeModal() {
    modal.classList.remove('show');
}

document.getElementById('modalClose').onclick = closeModal;
document.getElementById('modalOk').onclick = closeModal;

modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
});


// ===================== ЧИ ВІДКРИТО ЗАРАЗ =====================

function checkOpen() {
    let now = new Date();
    let day = now.getDay();
    let hour = now.getHours() + now.getMinutes() / 60;
    let isOpen = false;

    if (day >= 1 && day <= 5 && hour >= 8 && hour < 20) isOpen = true;
    if (day === 6 && hour >= 9 && hour < 16) isOpen = true;

    let status = document.getElementById('openStatus');
    if (isOpen) {
        status.textContent = 'Зараз відчинено';
        status.classList.add('open');
    } else {
        status.textContent = 'Зараз зачинено, але записатися можна онлайн';
        status.classList.remove('open');
    }
}

checkOpen();


// ===================== АНІМАЦІЯ ПРИ СКРОЛІ =====================

let animBlocks = document.querySelectorAll('.plus-list li, .calc, .form, .gallery-grid img, .review-box');

let observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

animBlocks.forEach(function (block) {
    block.classList.add('hidden-block');
    observer.observe(block);
});
