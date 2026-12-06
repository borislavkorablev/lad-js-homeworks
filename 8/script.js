/* --- TASK #1 Prototypes --- */
// #1 Postcard
function Postcard(from, to) {
    this.from = from;
    this.to = to;
}

Postcard.prototype.show = function() {
    console.log(`Отправитель: ${this.from}\nПолучатель: ${this.to}`);
};

Postcard.prototype.setFrom = function(from) {
    this.from = from;
};

const card = new Postcard('Ivan', 'Anna');
card.show(); // Отправитель: Ivan : Получатель: Anna
card.setFrom('Petr');
card.show(); // Отправитель: Petr : Получатель: Anna


// #2 Console
let animal = {
    eat() {
        this.full = true;
    },
};
let rabbit = {
    __proto__: animal,
};
rabbit.eat();
console.log(rabbit.full); // true (свойство full было записано в объект rabbit, не в прототип animal)
console.log(animal.full); // undefined



/* --- TASK #2 Classes --- */
// #3-4 Worker
class Worker {
    constructor (name, surname, rate, days) {
        this.name = name;
        this.surname = surname;
        this.rate = rate;
        this.days = days;
    }

    // геттеры и сеттеры
    get rate() {
        return this._rate;
    }
    get days() {
        return this._days;
    }
    set rate(rate) {
        if (rate <= 0) {
            console.log('Ставка может быть только положительным числом');
            return;
        }
        this._rate = rate;
    }
    set days(days) {
        if(!Number.isInteger(days) || days <= 0) {
            console.log('Количество дней — целое неотрицательное число');
            return;
        }
        this._days = days;
    }

    // Пользовательские методы
    getSalary() {
        console.log(this.rate * this.days);
    }
    getFullName() {
        console.log(`${this.name} ${this.surname}`);
    }
}

const worker = new Worker('Ivan', 'Ivanov', 3000, 20);
worker.getFullName(); // "Ivan Ivanov"
worker.getSalary(); // 60000
worker.days = -1; // Количество дней — целое неотрицательное число
console.log(worker.days); // 20
worker.days = 22;
worker.getSalary(); // 66000


// #5 MyString
class MyString {
    reverse(str) {
        return str.split('').reverse().join('');
    }

    ucFirst(str) {
        if (!str) return str;
        return str[0].toUpperCase() + str.slice(1);
    }

    ucWords(str) {
        return str.split(' ').map(word => this.ucFirst(word)).join(' ');
    }
}

const myString = new MyString();
console.log(myString.reverse('abcde')); // "edcba"
console.log(myString.ucFirst('javascript')); // "Javascript"
console.log(myString.ucWords('каждый охотник желает знать')); // "Каждый Охотник Желает Знать"


// #6 Validator
class Validator {
    charactersSearcher(str, allowedChars) {
        if (!str) return false;
        for (let char of str) {
            if (!allowedChars.includes(char)) {
                return false;
            }
        }
        return true;
    }

    isDomain(str) {
        const parts = str.split('.');
        if (parts.length < 2) {
            return false;
        }

        const domainChars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-';
        const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

        for (let part of parts) {
            if (!this.charactersSearcher(part, domainChars)) {
                return false;
            }
        }

        const lastPart = parts[parts.length - 1];
        if (lastPart.length < 2 || !this.charactersSearcher(lastPart, letters)) {
            return false;
        }

        return true;
    }

    isEmail(str) {
        const parts = str.split('@');
        if (parts.length !== 2) {
            return false;
        }

        const [name, domain] = parts;
        const nameChars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._-';

        return this.charactersSearcher(name, nameChars) && this.isDomain(domain);
    }

    isDate(str) {
        if (str.length !== 10) {
            return false;
        }

        const parts = str.split('.');
        if (parts.length !== 3) {
            return false;
        }    

        const [day, month, year] = parts;
        const digits = '0123456789';

        return (
        day.length === 2 &&
        month.length === 2 &&
        year.length === 4 &&
        this.charactersSearcher(day, digits) &&
        this.charactersSearcher(month, digits) &&
        this.charactersSearcher(year, digits)
        );
    }

    isPhone(str) {
        const digits = '0123456789';
        let restDigits = '';

        if (str.startsWith('+7') && str.length === 12) {
            restDigits = str.slice(2);
        } else if (str.startsWith('8') && str.length === 11) {
            restDigits = str.slice(1);
        } else {
            return false;
        }

        return this.charactersSearcher(restDigits, digits);
    }
}

const validator = new Validator();
console.log(validator.isEmail('ivan.petrov@mail.ru')); // true
console.log(validator.isEmail('ivan@mail')); // false
console.log(validator.isDate('2026-10-29')); // false
console.log(validator.isPhone('+79001234567')); // true



/* --- TASK #3 Inheritance --- */
// #7 Boss
class Boss extends Worker {
    constructor(name, surname, rate, days, workers) {
        super(name, surname, rate, days);
        this.workers = workers;
    }

    getSalary() {
        console.log(this.rate * this.days * this.workers);
    }
}

const boss = new Boss('Petr', 'Petrov', 5000, 20, 10);
boss.getFullName(); // "Petr Petrov"
boss.getSalary();   // 1000000


// #8 Student
class User {
    constructor(name, surname) {
        this.name = name;
        this.surname = surname;
    }

    getFullName() {
        return `${this.name} ${this.surname}`;
    }
}

class Student extends User {
    constructor(name, surname, year) {
        super(name, surname);
        this.year = year;
    }

    getCourse() {
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth(); 

        let course = currentYear - this.year;

        if (currentMonth >= 8) {
            course += 1;
        }

        return course;
    }
}

const student = new Student('Anna', 'Smirnova', 2024);
console.log(student.getFullName()); // "Anna Smirnova"
console.log(student.getCourse());   // 3 