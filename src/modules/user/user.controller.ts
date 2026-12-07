import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../utils/catchAsync";
import httpstatus from "http-status";
import { userService } from "./user.service";
import { sendResponse } from "../../utils/sendResponse";

const getMyProfile = catchAsync(async (req: Request, res: Response) => {
    const profile = await userService.getMyProfileFromDB(req.user?.id as string);

    sendResponse(res, {
        success: true,
        statusCode: httpstatus.OK,
        message: "User profile fetched successfully",
        data: { profile }
    });
});

const updateMyProfile = catchAsync(async (req: Request, res: Response) => {
    const userId = req.user?.id as string;
    const payload = req.body;

    const updatedProfile = await userService.updateMyProfileInDB(userId, payload);

    sendResponse(res, {
        success: true,
        statusCode: httpstatus.OK,
        message: "User profile updated successfully",
        data: { updatedProfile }
    });
});

const getMyProfileStats = catchAsync(async (req: Request, res: Response) => {
    const stats = await userService.getMyProfileStatsFromDB(req.user?.id as string);

    sendResponse(res, {
        success: true,
        statusCode: httpstatus.OK,
        message: "User profile statistics fetched successfully",
        data: { stats }
    });
});

export const userController = {
    getMyProfile,
    updateMyProfile,
    getMyProfileStats
};