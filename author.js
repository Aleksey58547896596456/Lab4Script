export class Author {
    #name;
    #birthYear;
    #isAlive;

    constructor(name = "Unknown", birthYear = 1800, isAlive = false) {
        this.#name = name;
        this.#birthYear = birthYear;
        this.#isAlive = isAlive;
    }

    get name() { 
        return this.#name; 
    }
    
    get birthYear() { 
        return this.#birthYear; 
    }
    
    get isAlive() { 
        return this.#isAlive; 
    }

    
    set name(value) { 
        if (typeof value === 'string' && value.length > 0) {
            this.#name = value;
        } else {
            console.error('Имя должно быть непустой строкой');
        }
    }

    set birthYear(value) {
        if (typeof value === 'number' && value > 0 && value < new Date().getFullYear()) {
            this.#birthYear = value;
        } else {
            console.error('Год рождения должен быть положительным числом меньше текущего года');
        }
    }

    set isAlive(value) {
        if (typeof value === 'boolean') {
            this.#isAlive = value;
        } else {
            console.error('Статус жизни должен быть boolean');
        }
    }

    
    show() {
        const info = `Автор: ${this.#name}, Год рождения: ${this.#birthYear}, Жив: ${this.#isAlive}`;
        console.log(info);
        return info;
    }

    delete() {
        this.#name = "DELETED";
        this.#birthYear = 0;
        this.#isAlive = false;
        console.log('Экземпляр автора удален');
        return 'Экземпляр автора удален';
    }

    copy() {
        return this;
    }

   
    #calculateCurrentAge() {
        if (this.#isAlive) {
            return new Date().getFullYear() - this.#birthYear;
        }
        return null;
    }

    
    static clone(original) {
        return new Author(original.name, original.birthYear, original.isAlive);
    }
}