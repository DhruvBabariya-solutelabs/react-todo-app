import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../config/database.js';

interface TodoAttributes {
  id: number;
  user_id: number;
  text: string;
  completed: boolean;
  created_at?: Date;
  updated_at?: Date;
}

interface TodoCreationAttributes extends Optional<TodoAttributes, 'id' | 'completed' | 'created_at' | 'updated_at'> {}

export class Todo extends Model<TodoAttributes, TodoCreationAttributes> implements TodoAttributes {
  declare id: number;
  declare user_id: number;
  declare text: string;
  declare completed: boolean;
  declare created_at: Date;
  declare updated_at: Date;

  declare readonly createdAt: Date;
  declare readonly updatedAt: Date;
}

Todo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id'
      },
      onDelete: 'CASCADE'
    },
    text: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: {
        notEmpty: true
      }
    },
    completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    },
    created_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    updated_at: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    }
  },
  {
    sequelize,
    tableName: 'todos',
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at'
  }
);
