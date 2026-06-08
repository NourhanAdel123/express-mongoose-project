import { user_model } from "../../DB/Models/user.model.js";

export const add_user = async (req, res, next) => {
  const { usernam, email, password, age, gender } = req.body;
  //   const userInstance = new user_model({
  //     username,
  //     email,
  //     password,
  //     gender,
  //     age,
  //   });
  //   await userInstance.save();

  //   const user = await user_model.insertMany(req.body);
  const usecheck = await user_model.findOne({ email });
  if (userCheck) {
    return res.json({ message: "user Dublicate" });
  }

  const user = await user_model.create(req.body);

  res.json({ message: "user created successfully", user });
  try {
  } catch (error) {
    res.json({ message: "failed to add user", err });
  }
};

export const get_user = async (req, res, next) => {
  const { email } = req.query;
  try {
    const user = await user_model.find();
    // const user = await user_model.findone({ email });

    res.json({ message: "get users successfully", user });
  } catch (error) {
    res.json({ message: "failed to get user", error });
  }
};

export const update_user = async (req, res, next) => {
  const { email, age } = req.body;
  try {
    // const user = await user_model.updateOne({ email }, { age });
    const user = await user_model.findOneAndUpdate(
      { email },
      { age },
      { new: true },
    );

    if (user.modifiedCount) {
      return res.json({ message: "user updated successfully", user });
    }
    res.json({ message: "user updated successfully", user });
  } catch (error) {
    res.json({ message: "failed to update user", error });
  }
};

export const delete_user = async (req, res, next) => {
  try {
    const { _id } = req.body;

    const deleted_user = await user_model.deleteOne({ _id });
    return res.json({ message: "user deleted successfully", deleted_user });
  } catch (error) {
    res.json({ message: "failed to delete user", error });
    console.log(error);
  }
};
