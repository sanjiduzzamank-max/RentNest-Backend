
import { prisma } from "../../lib/prisma";
import { RentalRequestStatus } from "../../../generated/prisma/enums";

interface CreateRentalRequestPayload {
  propertyId: string;
  moveInDate?: string;
  message?: string;
}

const createRentalRequestIntoDB = async (
  payload: CreateRentalRequestPayload,
  tenantId: string
) => {
  // 1. Find the requested property
  const property = await prisma.property.findUnique({
    where: {
      id: payload.propertyId,
    },
    select: {
      id: true,
      landlordId: true,
    },
  });

  if (!property) {
    throw new Error("Property not found.");
  }

  // 2. Prevent landlord from requesting their own property
  if (property.landlordId === tenantId) {
    throw new Error(
      "You cannot send a rental request for your own property."
    );
  }

  // 3. Prevent duplicate pending requests
  const existingRequest = await prisma.rentalRequest.findFirst({
    where: {
      tenantId,
      propertyId: payload.propertyId,
      status: RentalRequestStatus.PENDING,
    },
  });

  if (existingRequest) {
    throw new Error(
      "You already have a pending rental request for this property."
    );
  }

  // 4. Create rental request
  const rentalRequest = await prisma.rentalRequest.create({
    data: {
      tenantId,
      propertyId: payload.propertyId,
      moveInDate: payload.moveInDate
        ? new Date(payload.moveInDate)
        : undefined,
      message: payload.message,
    },
    include: {
      property: true,
      tenant: {
        omit: {
          password: true,
        },
      },
    },
  });

  return rentalRequest;
};

export const rentalRequestService = {
  createRentalRequestIntoDB,
};
