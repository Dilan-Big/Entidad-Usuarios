import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    // Información personal
    firstName: {
      type: String,
      required: true,
      trim: true,
    },

    lastName: {
      type: String,
      required: true,
      trim: true,
    },

    documentNumber: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    phone: {
      type: String,
    },

    // Seguridad
    password: {
      type: String,
      required: true,
    },

    // Información laboral
    position: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    hireDate: {
      type: Date,
      default: Date.now,
    },

    salary: {
      type: Number,
    },

    // Roles
    role: {
      type: String,
      enum: [
        "ADMIN",
        "HR",
        "MANAGER",
        "EMPLOYEE"
      ],
      default: "EMPLOYEE",
    },

    // Estado
    active: {
      type: Boolean,
      default: true,
    }
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export default model("User", userSchema);