import { FamousAuthor } from './famousAuthor.js';


function display(message) {
    const output = document.getElementById('output');
    const p = document.createElement('p');
    p.textContent = message;
    output.appendChild(p);
}


try {
    display('=== ДЕМОНСТРАЦИЯ РАБОТЫ КЛАССОВ ===');
    
    
    const authors = [
        new FamousAuthor('Лев Толстой', 1828, false, ['Нобелевская премия по литературе']),
        new FamousAuthor('Анна Ахматова', 1889, false, ['Премия Этна-Таормина', 'Международная поэтическая премия'])
    ];
    
    display('--- Метод show() для обоих авторов: ---');
    
    
    authors.forEach((author, index) => {
        const result = author.show();
        display(`${index + 1}. ${result}`);
    });
    
    display('--- Проверка геттеров: ---');
    display(`Имя первого автора: ${authors[0].name}`);
    display(`Год рождения второго автора: ${authors[1].birthYear}`);
    display(`Награды второго автора: ${authors[1].awards.join(', ')}`);
    
    display('--- Проверка сеттеров: ---');
    authors[0].name = 'Александр Пушкин';
    display(`После изменения имени: ${authors[0].name}`);
    
    display('--- Проверка методов copy() и clone(): ---');
    const copiedAuthor = authors[0].copy();
    display(`copy() возвращает тот же объект: ${copiedAuthor === authors[0]}`);
    
    const clonedAuthor = FamousAuthor.clone(authors[1]);
    display(`clone() создает новый объект: ${clonedAuthor !== authors[1]}`);
    
    display('--- Проверка метода delete(): ---');
    const deleteResult = authors[0].delete();
    display(`Результат delete(): ${deleteResult}`);
    
    display('=== ДЕМОНСТРАЦИЯ ЗАВЕРШЕНА ===');
    
} catch (error) {
    const output = document.getElementById('output');
    output.innerHTML = `<p style="color: red;">Ошибка: ${error.message}</p>`;
    console.error('Ошибка выполнения:', error);
}