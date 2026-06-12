import accountModel from "../models/account.model.js";

export async function createAccount(req, res) {
  const user = req.user;

  const account = await accountModel.create({
    user: user._id,
  });

  res.status(201).json({
    message: "Account created successfully",
    account,
  });
}

export async function getAllAccounts(req, res) {
  const accounts = await accountModel.find({
    user: req.user._id,
  });

  res.status(200).json({
    message: "Accounts fetched successfully",
    accounts,
  });
}

export async function getUserBalance(req, res) {
  const accountId = req.params.accountId;

  const account = await accountModel.findOne({
    _id: accountId,
    user: req.user._id,
  });

  if (!account) {
    return res.status(404).json({
      message: "account not found",
    });
  }

  console.log(req.user);

  const balance = await account.getBalance();

  res.status(200).json({
    accountId: account._id,
    balance,
  });
}
