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
      { name: "Chicken Biryani", halfPrice: 1900, fullPrice: 3300 },
      { name: "Chicken Pulao", halfPrice: 1900, fullPrice: 3300 },
      { name: "Chicken Karahi", halfPrice: 1500, fullPrice: 2600 },
      { name: "Chicken Seekh Kabab Karahi", halfPrice: 1700, fullPrice: 3100 },
      { name: "Chicken Pasinda", halfPrice: 1700, fullPrice: 3100 },
      { name: "Chicken Boneless Handi", halfPrice: 1700, fullPrice: 3100 },
      { name: "Chicken Qeema", halfPrice: 1300, fullPrice: 2200 },
      { name: "Chicken Nehari with Bone (1.25kg)", price: 2600 },
      { name: "Chicken Shami Kabab (12 Pcs)", price: 1300 },
      { name: "Chicken Lasagna", price: 1900 },
      { name: "Chicken Cutlets (12 Pcs)", price: 1100 },
      { name: "Chicken Cheese Cutlets (12 Pcs)", price: 1600 },
      { name: "Chicken Paratha", halfPrice: 1300, fullPrice: 2200 },
      { name: "Chicken Cheese Cutlets", halfPrice: 1600, fullPrice: 2700 },
    ],
  },
  {
    id: "mutton",
    title: "MUTTON",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 / Full Serves-6",
    items: [
      { name: "Mutton Biryani", halfPrice: 3100, fullPrice: 5600 },
      { name: "Mutton Yakhni Pulao", halfPrice: 2900, fullPrice: 5100 },
      { name: "Mutton Karahi", halfPrice: 2800, fullPrice: 4800 },
      { name: "Mutton Qeema", price: 6100 },
    ],
  },
  {
    id: "beef",
    title: "BEEF",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 / Full Serves-6",
    items: [
      { name: "Beef Biryani", halfPrice: 2700, fullPrice: 4100 },
      { name: "Beef Pulao (Yakhni)", halfPrice: 2700, fullPrice: 4100 },
      { name: "Beef Seekh Kabab Karahi", price: 2500 },
      { name: "Beef Pasinda", price: 3500 },
      { name: "Beef Nihari", price: 3800 },
      { name: "Beef Lasagna", price: 2100 },
      { name: "Beef Shami Kabab (12 Pcs)", price: 1600 },
      { name: "Beef Qeema", halfPrice: 1600, fullPrice: 2900 },
      { name: "Beef Behari Qeema", halfPrice: 1700, fullPrice: 3100 },
    ],
  },
  {
    id: "paratha",
    title: "PARATHA",
    subtitle: "DESI MOOD",
    servingInfo: "Half Serves-3 Pcs / Full Serves-6 Pcs",
    items: [
      { name: "Aloo Paratha", halfPrice: 500, fullPrice: 800 },
      { name: "Aloo Cheese Paratha", halfPrice: 700, fullPrice: 1300 },
      { name: "Aloo Achari Paratha", halfPrice: 550, fullPrice: 1000 },
      { name: "Chicken Paratha", halfPrice: 1200, fullPrice: 2200 },
      { name: "Chicken Cheese Paratha", halfPrice: 1450, fullPrice: 2800 },
    ],
  },
  {
    id: "frozen",
    title: "FROZEN FOOD",
    subtitle: "DESI MOOD",
    servingInfo: "Roll & Samosa (12 Pcs)",
    items: [
      { name: "Aloo Samosa", price: 650 },
      { name: "Aloo Cheese Samosa", price: 950 },
      { name: "Aloo Spring Roll", price: 700 },
      { name: "Aloo Cheese Spring Roll", price: 1000 },
      { name: "Chicken Samosa", price: 1000 },
      { name: "Chicken Cheese Samosa", price: 1300 },
      { name: "Chicken Spring Roll", price: 1100 },
      { name: "Chicken Cheese Spring Roll", price: 1500 },
      { name: "Beef Samosa", price: 1300 },
      { name: "Beef Cheese Samosa", price: 1500 },
      { name: "Beef Spring Roll", price: 1400 },
      { name: "Beef Cheese Spring Roll", price: 1700 },
      { name: "Meetha Samosa", price: 1300 },
    ],
  },
  {
    id: "halwa",
    title: "HALWA",
    subtitle: "DESI MOOD",
    servingInfo: "Per Kg (kilogram)",
    items: [
      { name: "Gajar Halwa", price: 1500},
      { name: "Channa Daal Halwa", price: 3000 },
      { name: "Basin Ka Halwa", price: 1000 },
      { name: "Kheer Special", price: 2100 },
      { name: "Sheer Khorma", price: 2100 },
    ],
  },
];