// Concrete Command: ReturnCommand
class ReturnCommand extends Command {
  constructor(loanManager, loanId) {
    super();
    this.loanManager = loanManager;
    this.loanId = loanId;
  }

  execute() {
    // Trigger returnLoan with the provided loanId
    this.loanManager.returnLoan(this.loanId);
  }
}

module.exports = ReturnCommand;
