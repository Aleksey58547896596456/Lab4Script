import { Author } from './author.js';

export class FamousAuthor extends Author {
    #awards;

    constructor(name = "Unknown", birthYear = 1800, isAlive = false, awards = []) {
        super(name, birthYear, isAlive);
        this.#awards = awards;
    }

    
    get awards() { 
        return [...this.#awards];
    }
    
    set awards(value) {
        if (Array.isArray(value)) {
            this.#awards = value;
        } else {
            console.error('Награды должны быть массивом');
        }
    }

    
    show() {
        const awardsText = this.#awards.length > 0 ? this.#awards.join(', ') : 'нет наград';
        const info = `Известный автор: ${this.name}, Год рождения: ${this.birthYear}, Награды: ${awardsText}`;
        console.log(info);
        return info;
    }

    delete() {
        this.#awards = [];
        const result = super.delete();
        const message = result + ' (включая награды)';
        console.log(message);
        return message;
    }

    copy() {
        return new FamousAuthor(this.name, this.birthYear, this.isAlive, [...this.#awards]);
    }

    
    static clone(original) {
        return new FamousAuthor(original.name, original.birthYear, original.isAlive, [...original.awards]);
    }
}