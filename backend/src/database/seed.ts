import { DataSource } from 'typeorm';
import { Product } from '../products/product.entity';
import databaseConfig from '../config/database.config';

// Standalone script — `npm run seed` — deliberately not wired through Nest's
// DI container so it stays fast to run and easy to read for a demo.
async function run() {
  const dataSource = new DataSource({
    ...(databaseConfig() as any),
    entities: [Product],
  });

  await dataSource.initialize();

  // pgvector needs the extension enabled once per database.
  await dataSource.query('CREATE EXTENSION IF NOT EXISTS vector;');

  const productsRepo = dataSource.getRepository(Product);
  await productsRepo.clear();

  await productsRepo.save([
    {
      nameEn: 'Aurora X1 Wireless Earbuds',
      nameKm: 'កាសស្តាប់ត្រចៀកឥតខ្សែ Aurora X1',
      brand: 'Aurora',
      category: 'audio',
      descriptionEn:
        'Compact true-wireless earbuds with active noise cancellation and a 30-hour case battery.',
      descriptionKm:
        'កាសស្តាប់ត្រចៀកឥតខ្សែពិតប្រាកដ តូចល្មម មានប្រព័ន្ធកាត់សំឡេងរំខាន និងថ្មប្រអប់ប្រើបានដល់ ៣០ម៉ោង។',
      price: 59.99,
      currency: 'USD',
      rating: 4.4,
      reviewCount: 812,
      imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
      specs: [
        { key: 'anc', labelEn: 'Noise cancellation', labelKm: 'កាត់សំឡេងរំខាន', value: 'Active' },
        { key: 'battery', labelEn: 'Battery life', labelKm: 'រយៈពេលថ្ម', value: '30 hrs (with case)' },
        { key: 'waterproof', labelEn: 'Water resistance', labelKm: 'ធន់នឹងទឹក', value: 'IPX4' },
        { key: 'bluetooth', labelEn: 'Bluetooth', labelKm: 'ប៊្លូធូស', value: '5.3' },
      ],
    },
    {
      nameEn: 'Nimbus Pro Wireless Earbuds',
      nameKm: 'កាសស្តាប់ត្រចៀកឥតខ្សែ Nimbus Pro',
      brand: 'Nimbus',
      category: 'audio',
      descriptionEn:
        'Premium earbuds with adaptive ANC, spatial audio, and a 24-hour case battery.',
      descriptionKm:
        'កាសស្តាប់ត្រចៀកលំដាប់ខ្ពស់ មានប្រព័ន្ធកាត់សំឡេងរំខានបែបប្រែប្រួល សំឡេងស្តេរេអូ ៣ វិមាត្រ និងថ្មប្រអប់ ២៤ម៉ោង។',
      price: 89.99,
      currency: 'USD',
      rating: 4.7,
      reviewCount: 1523,
      imageUrl: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=800',
      specs: [
        { key: 'anc', labelEn: 'Noise cancellation', labelKm: 'កាត់សំឡេងរំខាន', value: 'Adaptive' },
        { key: 'battery', labelEn: 'Battery life', labelKm: 'រយៈពេលថ្ម', value: '24 hrs (with case)' },
        { key: 'spatial', labelEn: 'Spatial audio', labelKm: 'សំឡេង ៣ វិមាត្រ', value: 'Yes' },
        { key: 'waterproof', labelEn: 'Water resistance', labelKm: 'ធន់នឹងទឹក', value: 'IPX5' },
        { key: 'bluetooth', labelEn: 'Bluetooth', labelKm: 'ប៊្លូធូស', value: '5.4' },
      ],
    },
    {
      nameEn: 'Kettra Rice Cooker 1.8L',
      nameKm: 'ឆ្នាំងអង្ករអគ្គិសនី Kettra ១.៨លីត្រ',
      brand: 'Kettra',
      category: 'home-appliance',
      descriptionEn:
        'Fuzzy-logic rice cooker with 8 presets, non-stick inner pot, and 24-hour keep-warm.',
      descriptionKm:
        'ឆ្នាំងអង្គររបស់ Kettra មានកម្មវិធីស្វ័យប្រវត្តិ ៨មុខម្ហូប ខ្នងក្នុងមិនជាប់ និងរក្សាកម្តៅរហូតដល់ ២៤ម៉ោង។',
      price: 45.0,
      currency: 'USD',
      rating: 4.5,
      reviewCount: 340,
      imageUrl: 'https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800',
      specs: [
        { key: 'capacity', labelEn: 'Capacity', labelKm: 'ចំណុះ', value: '1.8L (10 cups)' },
        { key: 'presets', labelEn: 'Cooking presets', labelKm: 'កម្មវិធីចម្អិន', value: '8' },
        { key: 'keepwarm', labelEn: 'Keep-warm', labelKm: 'រក្សាកម្តៅ', value: '24 hrs' },
        { key: 'warranty', labelEn: 'Warranty', labelKm: 'ធានា', value: '1 year' },
      ],
    },
  ]);

  console.log(`Seeded ${await productsRepo.count()} products.`);
  await dataSource.destroy();
}

run().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
