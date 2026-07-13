"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { z } from "zod";


const registerSchema = z.object({
  name: z.string().min(2),
  organisation: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(8),
});


export async function registerUser(formData: FormData) {

  const data = {
  name: formData.get("name"),
  organisation: formData.get("organisation"),
  email: formData.get("email"),
  password: formData.get("password"),
};

console.log("FORM DATA:", data);


  const validated = registerSchema.safeParse(data);


 if (!validated.success) {

  const errors = validated.error.flatten().fieldErrors;

  return {
    error:
      errors.password?.[0] ||
      errors.email?.[0] ||
      errors.name?.[0] ||
      errors.organisation?.[0] ||
      "Invalid information"
  };

}


  const {
    name,
    organisation,
    email,
    password
  } = validated.data;


  try {

    const existingUser = await prisma.user.findUnique({
      where: {
        email
      }
    });


    if (existingUser) {
      return {
        error: "Email already registered"
      };
    }


    const hashedPassword = await bcrypt.hash(
      password,
      10
    );


    const newOrganisation =
      await prisma.organisation.create({
        data: {
          name: organisation
        }
      });


    const newUser =
      await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: "ORG_ADMIN",
          organisationId: newOrganisation.id
        }
      });


    console.log("CREATED ORGANISATION:", newOrganisation);
    console.log("CREATED USER:", newUser);


    return {
      success: true,
      message: "User created successfully"
    };


  } catch (error) {

    console.error("DATABASE ERROR:", error);

    return {
      error: "Database error"
    };

  }

}