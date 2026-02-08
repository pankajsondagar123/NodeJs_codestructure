const UserRepository = require('../domain/UserRepository');
const User = require('../domain/User');

class InMemoryUserRepository extends UserRepository {
  constructor() {
    super();
    this.users = [];
    this.nextId = 1;
  }

  async findById(id) {
    return this.users.find(u => u.id === id);
  }

  async findAll() {
    return this.users;
  }

  async save(user) {
    user.id = this.nextId++;
    this.users.push(user);
    return user;
  }

  async delete(id) {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
      return true;
    }
    return false;
  }
}

module.exports = InMemoryUserRepository;
