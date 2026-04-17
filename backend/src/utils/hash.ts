import bcrypt from "bcrypt";

const SALT_ROUNDS = 12;

export const hashPassword = async (plainPassword: string): Promise<string> => {
  if (!plainPassword) throw new Error("Password is required");
  return await bcrypt.hash(plainPassword, SALT_ROUNDS);
};

export const comparePassword = async (
  plainPassword: string,
  hashedPassword: string,
): Promise<boolean> => {
  if (!plainPassword || !hashedPassword) {
    throw new Error("Missing password(s) for comparison");
  }
  return await bcrypt.compare(plainPassword, hashedPassword);
};
