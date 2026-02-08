const User = require('../domain/User');

class CreateUserUseCase {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute(userData) {
    const user = new User(null, userData.name, userData.email);
    
    if (!user.isValid()) {
      throw new Error('Invalid user data');
    }

    return await this.userRepository.save(user);
  }
}

module.exports = CreateUserUseCase;
