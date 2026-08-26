import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    clientName: {
      type: String,
      required: true,
    },
    industry: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ['Social Media', 'Branding', 'Reels', 'Ads', 'Content'],
    },
    servicesProvided: [
      {
        type: String,
      },
    ],
    image: {
      type: String,
      required: true,
    },
    problem: {
      type: String,
    },
    solution: [
      {
        type: String,
      },
    ],
    results: [
      {
        label: { type: String, required: true }, // e.g. "+220% Reach"
        metric: { type: String },
      },
    ],
    isFeatured: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Portfolio = mongoose.model('Portfolio', portfolioSchema);
export default Portfolio;
