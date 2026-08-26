import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    iconName: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
    },
    fullDescription: {
      type: String,
    },
    features: [
      {
        type: String,
      },
    ],
  },
  { timestamps: true }
);

const Service = mongoose.model('Service', serviceSchema);
export default Service;
