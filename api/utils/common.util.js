import { StatusCodes } from "http-status-codes";

export function checkBody(schema, body, res, next) {
  const { error } = schema.validate(body);
  if (error) {
    return res.status(StatusCodes.BAD_REQUEST).json({
      error: error.details[0].message,
    });
  }
  next();
}
