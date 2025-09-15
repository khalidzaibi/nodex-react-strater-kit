import 'dotenv/config';
import { connect, connection } from 'mongoose';
import * as bcrypt from 'bcrypt';

(async () => {
  try {
    const uri = process.env.MONGO_URI!;
    await connect(uri);

    const users = connection.collection('users');
    const userDetails = connection.collection('user_details');
    const userDocuments = connection.collection('user_documents');


    const email = 'admin@example.com';
    const existing = await users.findOne({ email });
    if (existing) {
      
      
      const existingDetail = await userDetails.findOne({ user: existing._id });
      if (!existingDetail) {
        await userDetails.insertOne({
          user: existing._id,
          address: 'Dubai Marina',
          phone: '+9715000000',
          dob: new Date('1990-01-01'),
          createdAt: new Date(),
          updatedAt: new Date()
        });
        console.log('Seeded user_details for existing admin.');
      }

       const existingDocs = await userDocuments.findOne({ user: existing._id });
        if (!existingDocs) {
          await userDocuments.insertMany([
            {
              user: existing._id,
              docType: 'Passport',
              fileUrl: 'https://fakeurl.com/uploads/passport.pdf',
              createdAt: new Date(),
              updatedAt: new Date(),
            },
            {
              user: existing._id,
              docType: 'Visa',
              fileUrl: 'https://fakeurl.com/uploads/visa.pdf',
              createdAt: new Date(),
              updatedAt: new Date(),
            },
          ]);
          console.log('Seeded user_documents for existing admin.');
        }
      // console.log('Seed user already exists:', email);
      process.exit(0);
    }

    const passwordHash = await bcrypt.hash('Admin@123', 10);
    const { insertedId } = await users.insertOne({
      email,
      passwordHash,
      name: 'Admin',
      role: 'admin',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    await userDetails.insertOne({
      user: insertedId,
      address: 'Dubai Marina',
      phone: '+9715000000',
      dob: new Date('1990-01-01'),
      createdAt: new Date(),
      updatedAt: new Date()
    });
    await userDocuments.insertMany([
      {
        user: insertedId,
        docType: 'Passport',
        fileUrl: 'https://fakeurl.com/uploads/passport.pdf',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        user: insertedId,
        docType: 'Visa',
        fileUrl: 'https://fakeurl.com/uploads/visa.pdf',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
    console.log('Seeded user -> email: admin@example.com | password: Admin@123');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
