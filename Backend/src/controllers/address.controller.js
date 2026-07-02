const addressModel=require("../models/address.model")

async function addAddress(req, res) {
  try {
    const {
      fullName,
      phone,
      street,
      city,
      state,
      pincode,
      country,
    } = req.body;

    const address = await addressModel.create({
      user: req.user.id,
      fullName,
      phone,
      street,
      city,
      state,
      pincode,
      country,
    });

    return res.status(201).json({
      success: true,
      message: "Address added successfully",
      address,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function getAddresses(req, res) {
  try {
    const addresses = await addressModel.find({
      user: req.user.id,
    });

    return res.status(200).json({
      success: true,
      addresses,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function updateAddress(req, res) {
  try {
    const address = await addressModel.findById(req.params.id);

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    if (address.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const updatedAddress = await addressModel.findByIdAndUpdate(
      req.params.id,
      {
        $set: req.body,
      },
      {
        returnDocument: "after",
      }
    );

    return res.status(200).json({
      success: true,
      message: "Address updated successfully",
      address: updatedAddress,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

async function deleteAddress(req, res) {
  try {
    const address = await addressModel.findById(req.params.id);

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Address not found",
      });
    }

    if (address.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    await addressModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Address deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

module.exports = {
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
};