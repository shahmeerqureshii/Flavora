export interface MenuItem {
  name: string;
  halfPrice?: number;
  fullPrice?: number;
  price?: number;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle?: string;
  servingInfo?: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "chicken",
    title: "CHICKEN",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 / Full Serves-6",
    items: [
      { name: "Chicken Biryani", halfPrice: 1800, fullPrice: 3200 },
      { name: "Chicken Pulao", halfPrice: 1800, fullPrice: 3200 },
      { name: "Chicken Karahi", halfPrice: 1400, fullPrice: 2500 },
      { name: "Chicken Muthiya", halfPrice: 1600, fullPrice: 3000 },
      { name: "Chicken Pasinda", halfPrice: 1600, fullPrice: 3000 },
      { name: "Chicken Boneless Handi", halfPrice: 1600, fullPrice: 3000 },
      { name: "Chicken Qeema", halfPrice: 1200, fullPrice: 2100 },
      { name: "Chicken Nehari with Bone (1.25kg)", price: 2500 },
      { name: "Chicken Shami Kabab (12 Pcs)", price: 1200 },
      { name: "Chicken Lasagna", price: 1800 },
      { name: "Chicken Cutlets (12 Pcs)", price: 1000 },
      { name: "Chicken Cheese Cutlets (12 Pcs)", price: 1500 },
      { name: "Chicken Paratha", halfPrice: 1200, fullPrice: 2300 },
      { name: "Chicken Cheese Cutlets", halfPrice: 1500, fullPrice: 2600 },
    ],
  },
  {
    id: "mutton",
    title: "MUTTON",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 / Full Serves-6",
    items: [
      { name: "Mutton Biryani", halfPrice: 3000, fullPrice: 5500 },
      { name: "Mutton Yakhni Pulao", halfPrice: 2800, fullPrice: 5000 },
      { name: "Mutton Karahi", halfPrice: 2700, fullPrice: 4700 },
      { name: "Mutton Qeema", price: 6000 },
    ],
  },
  {
    id: "beef",
    title: "BEEF",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 / Full Serves-6",
    items: [
      { name: "Beef Biryani", halfPrice: 2600, fullPrice: 4000 },
      { name: "Beef Pulao (Yakhni)", halfPrice: 2600, fullPrice: 4000 },
      { name: "Beef Muthiya", price: 2400 },
      { name: "Beef Pasinda", price: 3400 },
      { name: "Beef Nihari", price: 3700 },
      { name: "Beef Lasagna", price: 2000 },
      { name: "Beef Shami Kabab (12 Pcs)", price: 1500 },
      { name: "Beef Qeema", halfPrice: 1500, fullPrice: 2800 },
      { name: "Beef Behari Qeema", halfPrice: 1600, fullPrice: 3000 },
    ],
  },
  {
    id: "paratha",
    title: "PARATHA",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 / Full Serves-6",
    items: [
      { name: "Aloo Paratha", halfPrice: 400, fullPrice: 700 },
      { name: "Aloo Cheese Paratha", halfPrice: 600, fullPrice: 1200 },
      { name: "Aloo Achari Paratha", halfPrice: 450, fullPrice: 900 },
      { name: "Chicken Paratha", halfPrice: 1100, fullPrice: 2200 },
      { name: "Chicken Cheese Paratha", halfPrice: 1350, fullPrice: 2700 },
    ],
  },
  {
    id: "frozen",
    title: "FROZEN FOOD",
    subtitle: "DESI MOOD",
    servingInfo: "Roll & Samosa (12 Pcs)",
    items: [
      { name: "Aloo Samosa", price: 550 },
      { name: "Aloo Cheese Samosa", price: 850 },
      { name: "Aloo Spring Roll", price: 600 },
      { name: "Aloo Cheese Spring Roll", price: 900 },
      { name: "Chicken Samosa", price: 900 },
      { name: "Chicken Cheese Samosa", price: 1200 },
      { name: "Chicken Spring Roll", price: 1000 },
      { name: "Chicken Cheese Spring Roll", price: 1400 },
      { name: "Beef Samosa", price: 1200 },
      { name: "Beef Cheese Samosa", price: 1400 },
      { name: "Beef Spring Roll", price: 1300 },
      { name: "Beef Cheese Spring Roll", price: 1600 },
      { name: "Meetha Samosa", price: 1200 },
    ],
  },
  {
    id: "halwa",
    title: "HALWA",
    subtitle: "DESI MOOD",
    items: [
      { name: "Gajar Halwa", price: 1200 },
      { name: "Channa Daal Halwa", price: 1500 },
      { name: "Basin Ka Halwa", price: 850 },
      { name: "Kheer Special", price: 1600 },
      { name: "Sheer Khorma", price: 1500 },
    ],
  },
];