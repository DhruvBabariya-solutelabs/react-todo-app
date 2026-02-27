import { User } from './User.js';
import { Todo } from './Todo.js';
import { RefreshToken } from './RefreshToken.js';

// User has many Todos
User.hasMany(Todo, {
  foreignKey: 'user_id',
  as: 'todos'
});

Todo.belongsTo(User, {
  foreignKey: 'user_id',
  as: 'user'
});

// User has many RefreshTokens
User.hasMany(RefreshToken, {
  foreignKey: 'userId',
  as: 'refreshTokens',
  onDelete: 'CASCADE'
});

RefreshToken.belongsTo(User, {
  foreignKey: 'userId',
  as: 'refreshUser'
});

export { User, Todo, RefreshToken };
