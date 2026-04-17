import { Response } from "express";

export const successResponse = (
  res: Response,
  data: any,
  message = "Success",
  statusCode = 200,
) => {
  return res.status(statusCode).json({
    status: "success",
    message,
    data,
  });
};

export const errorResponse = (
  res: Response,
  message: string,
  statusCode = 400,
  errors?: any,
) => {
  const payload: any = {
    status: "fail",
    message,
  };
  if (errors) payload.errors = errors;
  return res.status(statusCode).json(payload);
};
