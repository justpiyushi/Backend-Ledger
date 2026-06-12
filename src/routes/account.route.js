import { Router } from "express";
import { authMiddleware } from "../middleware/auth.middleware.js";
import * as accountController from "../controller/accounts.controller.js";

const accountRouter = Router();

/**
 * - POST /api/accounts/
 * - create a new account
 * - Protected route
 */
accountRouter.post("/", authMiddleware, accountController.createAccount);

/**
 * - GET /api/accounts/
 * - GEt all accounts of the loggged-in user
 * - Protected route
 */

accountRouter.get("/", authMiddleware, accountController.getAllAccounts);

/**
 * - GET /api/accounts/balance/:accountId
 * - Get balance of the specified account
 */
accountRouter.get(
  "/balance/:accountId",
  authMiddleware,
  accountController.getUserBalance,
);

export default accountRouter;
