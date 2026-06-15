import { Schema, model } from 'mongoose';
import { wrapModelWithFallback } from './fallback';

const storefrontConfigSchema = new Schema(
  {
    heroSlides: {
      type: [Schema.Types.Mixed],
      default: []
    },
    promoCards: {
      type: [Schema.Types.Mixed],
      default: []
    },
    featuredBanners: {
      type: [Schema.Types.Mixed],
      default: []
    },
    megaDeals: {
      type: [Schema.Types.Mixed],
      default: []
    },
    categorySections: {
      type: [Schema.Types.Mixed],
      default: []
    },
    profitTier1: {
      type: Number,
      default: 1
    },
    profitTier2: {
      type: Number,
      default: 5
    },
    profitTier3: {
      type: Number,
      default: 10
    },
    settings: {
      type: Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

export const StorefrontConfig = wrapModelWithFallback(model('StorefrontConfig', storefrontConfigSchema), 'StorefrontConfig');
