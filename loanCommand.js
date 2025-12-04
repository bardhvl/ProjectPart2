// Concrete Command: LoanCommand
class LoanCommand extends Command {
  constructor(loanManager, user, equipment) {
    super();
    this.loanManager = loanManager;
    this.user = user;
    this.equipment = equipment;
  }

  execute() {
    // Trigger createLoan with the user and equipment to be loaned
    this.loanManager.createLoan(this.user, this.equipment);
  }
}

module.exports = LoanCommand;
