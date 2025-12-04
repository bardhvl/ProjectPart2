// Repository Pattern: EquipmentRepo
class EquipmentRepo {
  constructor() {
    this.equipmentList = [];
  }

  addEquipment(item) {
    this.equipmentList.push(item);
    console.log(`Equipment ${item.getName()} added to the repository.`);
  }

  getAvailableEquipment() {
    return this.equipmentList.filter(equipment => equipment.getStatus() === "available");
  }

  updateStatus(id, status) {
    const equipment = this.equipmentList.find(item => item.getId() === id);
    if (equipment) {
      equipment.setStatus(status);
      console.log(`Equipment ${equipment.getName()} status updated to ${status}.`);
    } else {
      console.log(`Equipment with ID ${id} not found.`);
    }
  }
}

module.exports = EquipmentRepo;
