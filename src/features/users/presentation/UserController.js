const { asyncHandler } = require('../../../shared/utils/asyncHandler');
const CreateUserUseCase = require('../application/CreateUserUseCase');
const GetUsersUseCase = require('../application/GetUsersUseCase');
const InMemoryUserRepository = require('../infrastructure/InMemoryUserRepository');

const userRepository = new InMemoryUserRepository();

class UserController {
  static createUser = asyncHandler(async (req, res) => {
    const useCase = new CreateUserUseCase(userRepository);
    const user = await useCase.execute(req.body);
    res.status(201).json({ success: true, data: user });
  });

  static getUsers = asyncHandler(async (req, res) => {
    const useCase = new GetUsersUseCase(userRepository);
    const users = await useCase.execute();
    res.status(200).json({ success: true, data: users });
  });
}

module.exports = UserController;
