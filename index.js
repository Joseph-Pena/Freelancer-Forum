/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function freelancer() {
    const randomNumber = Math.random();
    const randomIndex = Math.floor(randomNumber * NAMES.length);

    return {
        name: NAMES[randomIndex],
        occupation: OCCUPATIONS[randomIndex],
        rate: Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) + PRICE_RANGE.min
    }
}

console.log(freelancer());

// averageRate

const freelancers = [];

for (let i = 0; i < NUM_FREELANCERS; i++) {
    freelancers.push(freelancer())
}

function averageRate() {
    let total = 0;

    for (let i = 0; i < NUM_FREELANCERS; i++) {
        total += freelancers[i].rate
    }

    return total / NUM_FREELANCERS
}

console.log(averageRate());

const averageFreelancerRate = averageRate();

console.log(averageFreelancerRate);

function freelancerComponent(freelancer) {
    return `<div>${freelancer.name}</div>
    <div>${freelancer.occupation}</div>
    <div>${freelancer.rate}</div>`
}

console.log(freelancerComponent(freelancer()));

function freelancersComponent(freelancers) {
    let html = '';

    for (let i = 0; i < freelancers.length; i++) {
        html += freelancerComponent(freelancers[i])
    }

    return html;
}

console.log(freelancersComponent(freelancers))

function freelancerRateComponent(averageRate) {
    return `<div>${averageRate}</div>`
}

console.log(freelancerRateComponent(averageFreelancerRate));

function render() {
    const table = document.getElementById('table')

    for (let i = 0; i < freelancers.length; i++) {
        const row = document.createElement('tr');
        row.innerHTML = `
        <td>${freelancers[i].name}</td>
        <td>${freelancers[i].occupation}</td>
        <td>${freelancers[i].rate}</td>`;

        table.appendChild(row);
    }

    document.querySelector('p').textContent =
    `The average rate is $${averageFreelancerRate.toFixed(2)}`;
}

render();