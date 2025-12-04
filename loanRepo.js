// loanRepo.js

// Repository Pattern: LoanRepository 
class LoanRepository {
    constructor() {
        // Use a Map for O(1) lookup
        this._loans = new Map();
    }

    add(loan) {
        this._loans.set(loan.getLoanId(), loan); // Using getter for consistency
        console.log(`Loan ${loan.getLoanId()} saved to repository.`);
    }

    findById(id) {
        return this._loans.get(id) || null;
    }
    
    // Updated method to reflect a proper repository
    remove(loanId) {
        return this._loans.delete(loanId);
    }

    findAll() {
        return [...this._loans.values()];
    }
}


module.exports = LoanRepository;s