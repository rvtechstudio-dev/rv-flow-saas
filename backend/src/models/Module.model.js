import mongoose from 'mongoose';

const moduleSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client / business name is required'],
      trim: true,
    },
    workflowType: {
      type: String,
      enum: ['CRM Lead', 'Booking Portal', 'Inventory App', 'Employee Dashboard'],
      default: 'CRM Lead',
    },
    amount: {
      type: Number,
      required: [true, 'Value / amount is required'],
      min: [0, 'Amount cannot be negative'],
    },
    status: {
      type: String,
      enum: ['New', 'In Progress', 'Closed'],
      default: 'New',
    },
    owner: {
      type: String,
      default: 'User',
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model('Module', moduleSchema);