
import { Request, Response } from "express";
import httpStatus from "http-status";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendResponse";
import { rentalRequestService } from "./rentalRequest.service";

const createRentalRequest = catchAsync(
  async (req: Request, res: Response) => {
    const tenantId = req.user?.id as string;

    const rentalRequest =
      await rentalRequestService.createRentalRequestIntoDB(
        req.body,
        tenantId
      );

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "Rental request created successfully",
      data: { rentalRequest },
    });
  }
);

export const rentalRequestController = {
  createRentalRequest,
};
