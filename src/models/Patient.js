import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
      validate: {
        validator: function (value) {
          // Acepta letras, espacios, tildes y Ñ/ñ
          return /^[A-Za-zÁéíóúÁÉÍÓÚñÑ\s]+$/.test(value);
        },
        message: "First name should contain only letters and spaces.",
      },
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
      validate: {
        validator: function (value) {
          // Acepta letras, espacios, tildes y Ñ/ñ
          return /^[A-Za-zÁéíóúÁÉÍÓÚñÑ\s]+$/.test(value);
        },
        message: "Last name should contain only letters and spaces.",
      },
    },
    idNumber: {
      type: Number,
      required: true,
      unique: true,
      validate: {
        validator: function (value) {
          return /^[0-9]+$/.test(value.toString());
        },
        message: "ID number should contain only numbers.",
      },
    },
    birthDate: {
      type: Date,
      required: true,
      validate: {
        validator: function (value) {
          return value < new Date();
        },
        message: "Date of birth must be in the past.",
      },
    },
    gender: {
      type: String,
      required: true,
      enum: ["Male", "Female", "Other"],
    },
    address: {
      type: String,
      required: true,
      trim: true,
      minlength: 5,
      maxlength: 100,
      validate: {
        validator: function (value) {
          // Acepta tildes, Ñ, espacios, comas, puntos, guiones, # y /
          return /^[A-Za-z0-9ÁéíóúÁÉÍÓÚñÑ\s,.\-#\/]+$/.test(value);
        },
        message: "Address contains invalid characters.",
      },
    },
    numberPhone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate: {
        validator: function (value) {
          return /^[0-9]{10}$/.test(value);
        },
        message: "Phone number should contain only 10 digits.",
      },
    },
  },
  {
    timestamps: true,
  },
);

// Propiedad Virtual corregida para calcular la edad
patientSchema.virtual("age").get(function () {
  if (!this.birthDate) return null;
  const today = new Date();
  const birthDate = new Date(this.birthDate);
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
});

patientSchema.set("toObject", { virtuals: true });
patientSchema.set("toJSON", { virtuals: true });

export const Patient = mongoose.model("Patient", patientSchema);
