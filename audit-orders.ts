import mongoose from 'mongoose';
import { Order } from './server/models/Order';
import dotenv from 'dotenv';
dotenv.config();

async function runAudit() {
  console.log("Connecting database...");
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/morvex');
  
  console.log("Validating Order schema matches payload expectations...");
  const samplePayload = {
    user: new mongoose.Types.ObjectId(),
    items: [
      {
        product: new mongoose.Types.ObjectId(),
        name: "Test Audit Product",
        quantity: 2,
        price: 45.99,
        image: "https://example.com/image.jpg",
      }
    ],
    itemsCount: 2,
    itemsSummary: "2x Test Audit Product",
    shippingAddress: {
      fullName: "Test User",
      firstName: "Test",
      lastName: "User",
      street: "123 Main St Apt 4",
      apartmentUnit: "Apt 4",
      city: "Test City",
      state: "CA",
      zipCode: "90210",
      country: "US",
      phone: "555-1234",
      email: "test@example.com"
    },
    paymentMethod: "Test Bypass",
    subtotal: 91.98,
    discountAmount: 0,
    shippingCost: 5.00,
    taxAmount: 7.35,
    total: 104.33,
    taxRate: 0.08,
    status: "Processing",
  };
  
  try {
     const testOrder = new Order(samplePayload);
     const doc = await testOrder.save();
     console.log("PASS: Database insertion successful. ID:", doc._id);
     
     // fetch orders
     const orders = await Order.find({ _id: doc._id }).lean();
     if(orders.length > 0) {
        console.log("PASS: Order visibility successful.");
     } else {
        console.log("FAIL: Order not visible in database after insertion.");
     }
  } catch (err) {
     console.log("FAIL: Schema constraint failed during insertion:", err);
  }

  process.exit(0);
}

runAudit();
