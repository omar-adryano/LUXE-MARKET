import { Schema, model } from 'mongoose';
import { wrapModelWithFallback } from './fallback';

const categorySchema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide a category name'],
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    bannerImage: {
      type: String,
      trim: true,
    },
    bannerLink: {
      type: String,
      trim: true,
    },
    productLimit: {
      type: Number,
      default: 20,
    },
    sortMode: {
      type: String,
      enum: ['manual', 'auto_newest', 'auto_bestseller', 'auto_price_low_high', 'auto_price_high_low'],
      default: 'auto_newest',
    },
    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

// Pre-save slug generator helper
categorySchema.pre('validate', function (this: any, next: any) {
  if (this.name && !this.slug) {
    this.slug = this.name
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

export const Category = wrapModelWithFallback(model('Category', categorySchema), 'Category');

