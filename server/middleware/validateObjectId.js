import mongoose from 'mongoose';

const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      status: 'error',
      message: 'ID inválido',
      code: 'INVALID_ID'
    });
  }
  next();
};

export default validateObjectId;