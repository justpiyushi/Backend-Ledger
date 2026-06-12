import { Router } from "express";
import {
  authMiddleware,
  authSystemUserMiddleware,
} from "../middleware/auth.middleware.js";
import * as transactionController from "../controller/transaction.controller.js";

const transactionRouter = Router();

/**
 * - POST /api/transaction/
 * - Create a new transaction
 */

transactionRouter.post(
  "/",
  authMiddleware,
  transactionController.createTransaction,
);

/**
 * - POST /api/transaction/system/initial-fund
 * - Create initial funds transaction from system user
 */
transactionRouter.post(
  "/system/initial-funds",
  authSystemUserMiddleware,
  transactionController.createInitialFunds,
);

export default transactionRouter;
