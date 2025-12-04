// Entity Class: Equipment
class Equipment {
  constructor(id, name, status = "available") {
    this.id = id;
    this.name = name;
    this.status = status;
  }

  getId() {
    return this.id;
  }

  getName() {
    return this.name;
  }

  getStatus() {
    return this.status;
  }

  setStatus(status) {
    this.status = status;
  }
}

module.exports = Equipment;
