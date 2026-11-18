/* --- TASK #1 this, bind --- */

// #1.1 - [object Window]
// #1.2 - Вася
// #1.3 - undefined


/* --- TASK #2 context --- */
// #2.1 - нужно привязать функции к объекту user с помощью bind
// askPassword(user.loginOk.bind(user), user.loginFail.bind(user));
// если пароль верный - Вася logged in
// если нет - Вася failed to log in

// #2.2 user привязывает объект John, a true/false передается в качестве аргумента функции login в объекте user
// askPassword(user.login.bind(user, true), user.login.bind(user, false));

// #2.3 нужно создать функцию, которая будет копией самой себя, но привязанную к объекту elem
// func = func.bind(elem);


/* --- TASK #3 closure --- */
// #3.1 - из-за таймера я не могу выводить результаты других задач по очереди, поэтому запуск таймера я сделал комментарием
function createTimer(start, end) {
  let current = start;

  return function (intervalId) {
    if (current < end) {
      return;
    }

    if (current === end) {
      console.log(`${current} - Таймер завершил работу`);
      if (intervalId) clearInterval(intervalId);
    } else {
      console.log(current);
    }

    current--;
  };
}

const tick = createTimer(3, 0);
console.log('Задание 3.1. Таймер запущен:');
// const timerId = setInterval(() => {
//   tick(timerId);
// }, 1000);


/* --- TASK #4 --- */
// #4.1
let city1 = {
    name: 'Leningrad',
    population: 3000000,
    getName: function() {
        return this.name;
    },
    getPopulation: function() {
        return this.population;
    },
    setProp: function(key, value) { 
        this[key] = value;       
    }
}

console.log(`\nЗадание 4.1.\nГород: ${city1.getName()}\nНаселение: ${city1.getPopulation()}`);
city1.setProp('population', 350000);
console.log(`Население после изменения: ${city1.getPopulation()}`);

// #4.2
let city2 = {
  name: 'Tbilisi',
  population: 1200000,
};

console.log(`\nЗадание 4.2.\nНазвание второго города: ${city1.getName.call(city2)}\nНаселение второго города: ${city1.getPopulation.apply(city2)}`);
const setCity2Prop = city1.setProp.bind(city2);
setCity2Prop('name', 'Batumi');
setCity2Prop('population', 180000);

console.log('Значения city2 после изменения:');
console.log(city2);

// #4.3
function makeVolume(height) {
  return function (length, width) {
    return length * width * height;
  };
}

const volumeHeight10 = makeVolume(10);

console.log(`\nЗадание 4.3.\nОбъем с высотой 10, длиной 2 и шириной 3: ${volumeHeight10(2, 3)}`);