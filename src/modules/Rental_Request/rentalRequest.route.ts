
import { Router } from "express";
import { Role } from "../../../generated/prisma/enums";
import { auth } from "../../middlewares/auth";
import { validateRequest } from "../../middlewares/validateRequest";
import { rentalRequestController } from "./rentalRequest.controller";
import { RentalRequestValidation } from "./rentalRequest.validation";

const router = Router();

router.post(
  "/",
  auth(Role.TENANT),
  validateRequest(
    RentalRequestValidation.createRentalRequestValidationSchema
  ),
  rentalRequestController.createRentalRequest
);

export const rentalRequestRoutes = router;
