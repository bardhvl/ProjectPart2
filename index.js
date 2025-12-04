// index.js (or whichever file runs the application)

// Import ALL necessary components
const Command = require("./command"); // Assuming this is correct
const User = require("./user"); // <-- NEW IMPORT
const Equipment = require("./equipment");
const Loan = require("./loan");
const LoanCommand = require("./loanCommand");
const ReturnCommand = require("./returnCommand");
const LoanManager = require("./loanManager");
const EquipmentRepo = require("./equipmentRepo");
const LoanRepository = require("./loanRepo"); // <-- NEW IMPORT
const NotificationService = require("./notificationService");

// --- 1. Initialize Repositories ---
const equipmentRepo = new EquipmentRepo();
const loanRepo = new LoanRepository(); // <-- NEW INSTANTIATION

// --- 2. Initialize Core Services (Injecting Dependencies) ---
// LoanManager requires the repositories it coordinates
const loanManager = new LoanManager(loanRepo, equipmentRepo); 
const notificationService = new NotificationService();

// --- 3. Create Entities and Subscribe Observer ---
const equipment1 = new Equipment(1, "Laptop");
const equipment2 = new Equipment(2, "Projector");

equipmentRepo.addEquipment(equipment1);
equipmentRepo.addEquipment(equipment2);

// Create a proper User object (Observer)
const user = new User(101, "John Doe", "john.doe@university.edu"); // <-- NEW USER CLASS

// Subscribe the user (Observer) to notifications (Subject)
notificationService.subscribe(user);

// --- 4. Execute Commands ---
console.log("\n--- Executing Loan Command ---");
const loanCommand = new LoanCommand(loanManager, user, equipment1);
loanCommand.execute();
notificationService.notify(`A new loan has been created for ${user.getName()} (Equipment ID: ${equipment1.getId()}).`);

// Check the status
console.log("\nAvailable Equipment:", equipmentRepo.getAvailableEquipment().map(e => e.getName()));


console.log("\n--- Executing Return Command ---");
// Return the loan with ID "L1"
const returnCommand = new ReturnCommand(loanManager, "L1"); 
returnCommand.execute();

// Notify about the loan return
notificationService.notify(`Loan L1 has been returned.`);

// Check the status again
console.log("\nAvailable Equipment:", equipmentRepo.getAvailableEquipment().map(e => e.getName()));