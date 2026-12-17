import fs from 'node:fs';
import path from 'node:path';
import { catalogue } from '../data';

const catalogueInfoPath = path.join(process.cwd(), 'content', 'blog', 'cetalog.json');
const productInfo = JSON.parse(fs.readFileSync(catalogueInfoPath, 'utf8').replace(/^\uFEFF/, ''));

const extraProductImages = {
  6: ['6b.jpg'],
  41: ['41b.jpg'],
  60: ['60a.jpg', '60b.jpg'],
  61: ['61a.jpg'],
};

export const categoryNames = {
  heart: 'Heart & Blood',
  skin: 'Skin Care',
  hair: 'Hair Care',
  male: 'Male Health',
  children: 'Children',
  female: 'Female Health',
  ortho: 'Orthopaedic',
  wellness: 'General Well Being',
  nervous: 'Head/Nervous System',
  respiratory: 'Respiratory System',
  urinary: 'Urinary & Kidney',
  lifestyle: 'Lifestyle',
  gastro: 'Gastrointestinal',
  bowel: 'Bowel Movement',
};

export const products = productInfo.map((item) => {
  const id = Number(item['template num']);
  const catalogueEntry = catalogue.find((entry) => entry.page === id);

  return {
    ...item,
    id,
    name: catalogueEntry?.name ?? `Product ${item['template num']}`,
    category: categoryNames[item.catagory] ?? 'Homoeopathic range',
    images: [`/catalog/${id}.jpg`, ...(extraProductImages[id] ?? []).map((image) => `/catalog/${image}`)],
  };
});

export function getProductById(id) {
  return products.find((product) => product.id === Number(id));
}