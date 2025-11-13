const students = [
    {
        id: 1,
        name: "Tom",
        age: 18,
        city: "Bishkek",
        grades: [5, 4, 3, 5],
        hobbies: ["football", "gaming"],
        isGraduated: false
    },
    {
        id: 2,
        name: "Anna",
        age: 20,
        city: "Osh",
        grades: [3, 2, 4, 3],
        hobbies: ["reading", "painting", "yoga"],
        isGraduated: true
    },
    {
        id: 3,
        name: "Bob",
        age: 19,
        city: "Karakol",
        grades: [5, 5, 5, 4],
        hobbies: [],
        isGraduated: false
    },
    {
        id: 4,
        name: "Lisa",
        age: 22,
        city: "Bishkek",
        grades: [4, 5, 5, 5],
        hobbies: ["volleyball", "travel"],
        isGraduated: true
    },
    {
        id: 5,
        name: "John",
        age: 21,
        city: "Talas",
        grades: [2, 3, 2, 4],
        hobbies: ["movies", "football"],
        isGraduated: false
    },
    {
        id: 6,
        name: "Mila",
        age: 23,
        city: "Osh",
        grades: [5, 4, 4, 5],
        hobbies: ["reading", "cooking"],
        isGraduated: true
    },
    {
        id: 7,
        name: "Alex",
        age: 19,
        city: "Naryn",
        grades: [3, 3, 4, 3],
        hobbies: ["music", "football"],
        isGraduated: false
    },
    {
        id: 8,
        name: "Kate",
        age: 20,
        city: "Bishkek",
        grades: [4, 4, 5, 5],
        hobbies: ["dance", "photography"],
        isGraduated: true
    },
    {
        id: 9,
        name: "Nick",
        age: 18,
        city: "Talas",
        grades: [5, 5, 4, 5],
        hobbies: ["gaming", "reading"],
        isGraduated: false
    },
    {
        id: 10,
        name: "Sara",
        age: 21,
        city: "Osh",
        grades: [4, 5, 3, 4],
        hobbies: ["travel", "yoga"],
        isGraduated: true
    }
];

const container = document.getElementById("container");

function renderStudents() {
    container.innerHTML = "";

    students.forEach(student => {
        const card = document.createElement("div");
        card.classList.add("card");

        const status = document.createElement("span");
        status.classList.add("status", student.isGraduated ? "green" : "red");

        const avgGrade = (student.grades.reduce((a, b) => a + b, 0) / student.grades.length).toFixed(2);

        card.innerHTML = `
      <h3>${student.name}</h3>
      <p>Возраст: ${student.age}</p>
      <p>Город: ${student.city}</p>
      <p>Средний балл: ${avgGrade}</p>
      <p>Хобби:</p>
      <ul>${student.hobbies.length ? student.hobbies.map(h => `<li>${h}</li>`).join("") : "<li>Нет хобби</li>"}</ul>
    `;

        card.prepend(status);
        container.appendChild(card);
    });
}

renderStudents();

const names = students.map(s => s.name);
console.log("Имена студентов:", names);

const youngStudents = students.filter(s => s.age <= 19);
console.log("Младше или равно 19 лет:", youngStudents);

const gradesOnly = students.map(s => ({
    id: s.id,
    name: s.name,
    grade: (s.grades.reduce((a, b) => a + b, 0) / s.grades.length).toFixed(2)
}));
console.log("ID, имя и средний балл:", gradesOnly);

const ages = students.map(s => s.age);
const minAge = Math.min(...ages);
const maxAge = Math.max(...ages);
console.log(`Разница в возрасте: ${maxAge - minAge} лет`);

const graduatedCount = students.filter(s => s.isGraduated).length;
console.log(`Количество выпускников: ${graduatedCount}`);

const reversed = [...students].reverse();
console.log("Перевёрнутый массив:", reversed);