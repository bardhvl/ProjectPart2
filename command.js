// Command Pattern: Abstract Command
class Command {
  execute() {
    throw new Error("Abstract method!");
  }
}

module.exports = Command;
