// loan.js

// Entity Class: Loan
class Loan {
    constructor(loanId, equipment, user, startDate, dueDate) {
        this.loanId = loanId;
        this.equipment = equipment;
        this.user = user;
        this.startDate = startDate; // Added from UML
        this.dueDate = dueDate;
        this.isActive = true; // Added from UML
    }

    getLoanId() {
        return this.loanId;
    }
    
    // ... (other getters)

    // New method to match UML's state
    closeLoan() {
        this.isActive = false;
    }
}

module.exports = Loan;