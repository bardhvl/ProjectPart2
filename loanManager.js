// loanManager.js

// Singleton Pattern: LoanManager (Now acts as a Facade/Service Layer)
class LoanManager {
    // Constructor now requires repositories
    constructor(loanRepository, equipmentRepo) {
        // 1. Singleton Check
        if (LoanManager.instance) return LoanManager.instance;
        
        // 2. Facade/Service setup: Inject and store the Repositories
        this.loanRepo = loanRepository;
        this.equipmentRepo = equipmentRepo;
        
        LoanManager.instance = this;
    }

    createLoan(user, equipment) {
        // Check if equipment is available (business logic)
        if (equipment.getStatus() !== "available") {
            console.log(`Loan failed: ${equipment.getName()} is currently ${equipment.getStatus()}.`);
            return;
        }

        const loanId = `L${this.loanRepo.findAll().length + 1}`;
        const startDate = new Date();
        const dueDate = new Date(startDate);
        dueDate.setDate(dueDate.getDate() + 7);

        // Create the Loan entity
        const loan = new Loan(loanId, equipment, user, startDate, dueDate);
        
        // Use the Repository to save the loan
        this.loanRepo.add(loan);

        // Update Equipment status via its Repository
        this.equipmentRepo.updateStatus(equipment.getId(), "on loan");
        
        console.log(`Loan created for ${user.getName()} with loanId ${loanId}`);
    }

    returnLoan(loanId) {
        const loan = this.loanRepo.findById(loanId);
        
        if (!loan || !loan.isActive) {
            console.log(`Loan ${loanId} not found or already returned.`);
            return;
        }

        // Close the loan entity and update repositories
        loan.closeLoan(); // Update the entity state (from loan.js)
        
        // Update equipment status
        const equipment = loan.getEquipment();
        this.equipmentRepo.updateStatus(equipment.getId(), "available");

        // The loan is logically complete, you could remove it or just keep it closed.
        // For simplicity, we'll log the completion:
        console.log(`Loan ${loanId} returned by ${loan.getUser().getName()}. Equipment status updated.`);
    }
}

module.exports = LoanManager;