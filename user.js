// user.js

/**
 * Represents a User in the system and acts as an Observer.
 */
class User {
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    // The method required by the Observer Pattern
    notify(message) {
        console.log(`[USER ${this.name} ALERT] - Email to ${this.email}: ${message}`);
    }

    getId() {
        return this.id;
    }
    
    getName() {
        return this.name;
    }
}

module.exports = User;