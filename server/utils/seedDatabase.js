import User from '../models/User.js';
import Crop from '../models/Crop.js';
import Fertilizer from '../models/Fertilizer.js';
import Product from '../models/Product.js';
import Tool from '../models/Tool.js';
import Dealership from '../models/Dealership.js';
import Shipment from '../models/Shipment.js';
import ShipmentTimeline from '../models/ShipmentTimeline.js';
import Alert from '../models/Alert.js';
import Disruption from '../models/Disruption.js';
import Honoree from '../models/Honoree.js';
import Submission from '../models/Submission.js';
import {
  crops,
  fertilizers,
  products,
  tools,
  dealerships,
  shipments,
  shipmentTimelines,
  alerts,
  disruptions,
  honorees,
} from '../data/seedData.js';

const normalizeUserIndexes = async () => {
  const indexes = await User.collection.indexes();
  const legacyPhoneIndex = indexes.find((index) => index.name === 'phone_1');

  if (legacyPhoneIndex) {
    await User.collection.dropIndex('phone_1');
  }

  await User.syncIndexes();
};

const seedModelIfEmpty = async (Model, data) => {
  const count = await Model.countDocuments();
  if (!count) {
    await Model.insertMany(data);
  }
};

const seedMissingRecords = async (Model, data, keyOrResolver) => {
  for (const item of data) {
    const query =
      typeof keyOrResolver === 'function'
        ? keyOrResolver(item)
        : { [keyOrResolver]: item[keyOrResolver] };
    const exists = await Model.exists(query);
    if (!exists) {
      await Model.create(item);
    }
  }
};

const syncSeedFields = async (Model, data, keyOrResolver, fields) => {
  for (const item of data) {
    const query =
      typeof keyOrResolver === 'function'
        ? keyOrResolver(item)
        : { [keyOrResolver]: item[keyOrResolver] };

    const existing = await Model.findOne(query);
    if (!existing) {
      continue;
    }

    let changed = false;

    for (const field of fields) {
      if (existing[field] !== item[field]) {
        existing[field] = item[field];
        changed = true;
      }
    }

    if (changed) {
      await existing.save();
    }
  }
};

const seedDatabase = async () => {
  await normalizeUserIndexes();

  await seedMissingRecords(Crop, crops, 'name');
  await seedMissingRecords(Fertilizer, fertilizers, 'name');
  await seedMissingRecords(Product, products, (item) => ({ crop: item.crop, farmer: item.farmer }));
  await seedMissingRecords(Tool, tools, 'name');
  await seedMissingRecords(Dealership, dealerships, 'name');
  await seedMissingRecords(Shipment, shipments, 'shipmentCode');
  await seedMissingRecords(ShipmentTimeline, shipmentTimelines, (item) => ({
    shipmentCode: item.shipmentCode,
    event: item.event,
  }));
  await seedMissingRecords(Alert, alerts, 'alertCode');
  await seedMissingRecords(Disruption, disruptions, 'disruptionCode');
  await seedMissingRecords(Honoree, honorees, 'name');
  await seedModelIfEmpty(Submission, []);

  await syncSeedFields(Crop, crops, 'name', ['image']);
  await syncSeedFields(Product, products, (item) => ({ crop: item.crop, farmer: item.farmer }), ['image']);
  await syncSeedFields(Tool, tools, 'name', ['image']);
  await syncSeedFields(Dealership, dealerships, 'name', ['image']);

  const demoUser = await User.findOne({ email: 'demo@farmtech.com' });
  if (!demoUser) {
    await User.create({
      name: 'Demo Farmer',
      email: 'demo@farmtech.com',
      password: 'demo12345',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo%20Farmer',
    });
  }
};

export default seedDatabase;
