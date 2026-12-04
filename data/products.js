import tableRunner from "../assets/images/table-runner.jpeg";
import mugCover from "../assets/images/mug-cover.jpeg";
import trinketTray from "../assets/images/trinket-tray.jpeg";
import tableRunnerDetail1 from "../assets/images/table-runner-detail-1.jpeg";
import tableRunnerDetail2 from "../assets/images/table-runner-detail-2.jpeg";
import mugCoverDetail1 from "../assets/images/mug-cover-detail-1.jpeg";
import mugCoverDetail2 from "../assets/images/mug-cover-detail-2.jpeg";
import bottleCover from "../assets/images/bottle-cover.jpeg";
import bottleCoverDetail1 from "../assets/images/bottle-cover-detail-1.jpeg";
import bottleCoverDetail2 from "../assets/images/bottle-cover-detail-2.jpeg";
import embroideredCoasters from "../assets/images/embroidered-coasters.jpeg";
import embroideredCoastersDetail1 from "../assets/images/embroidered-coasters-detail-1.jpeg";
import embroideredCoastersDetail2 from "../assets/images/embroidered-coasters-detail-2.jpeg";
import cutleryRoll from "../assets/images/cutlery-roll.jpeg";
import cutleryRollDetail1 from "../assets/images/cutlery-roll-detail-1.jpeg";
import cutleryRollDetail2 from "../assets/images/cutlery-roll-detail-2.jpeg";
import embroideredTray from "../assets/images/embroidered-tray.jpeg";
import embroideredTrayDetail1 from "../assets/images/embroidered-tray-detail-1.jpeg";
import embroideredTrayDetail2 from "../assets/images/embroidered-tray-detail-2.jpeg";
import basketLiner from "../assets/images/basket-liner.jpeg";
import basketLinerDetail1 from "../assets/images/basket-liner-detail-1.jpeg";
import basketLinerDetail2 from "../assets/images/basket-liner-detail-2.jpeg";
import trinketTrayDetail1 from "../assets/images/trinket-tray-detail-1.jpeg";
import trinketTrayDetail2 from "../assets/images/trinket-tray-detail-2.jpeg";
import napkinSet from "../assets/images/napkin-set.jpeg";
import napkinSetDetail1 from "../assets/images/napkin-set-detail-1.jpeg";
import napkinSetDetail2 from "../assets/images/napkin-set-detail-2.jpeg";
import tissueHolder from "../assets/images/tissue-holder.jpeg";
import tissueHolderDetail1 from "../assets/images/tissue-holder-detail-1.jpeg";
import tissueHolderDetail2 from "../assets/images/tissue-holder-detail-2.jpeg";
import tableCloth from "../assets/images/table-cloth.jpeg";
import tableClothDetail1 from "../assets/images/table-cloth-detail-1.jpeg";
import chairCover from "../assets/images/chair-cover.jpeg";

export const products = [
  { id: 1, name: "Table Runner", category: "Table Runners", price: 2195.7, short: "Toda embroidery table runner", dimensions: "180 × 35 cm", material: "Cotton textile, embroidery thread", description: "A heritage-inspired table runner created for considered dining spaces.", image: tableRunner, gallery: [tableRunnerDetail1, tableRunnerDetail2] },
  { id: 2, name: "Mug Cover", category: "Home Décor", price: 535, short: "Hand-embroidered mug cover", dimensions: "21 × 8 cm", material: "Cotton textile, embroidery thread", description: "A hand-embroidered mug cover that brings a traditional geometric detail to everyday use.", image: mugCover, gallery: [mugCoverDetail1, mugCoverDetail2] },
  { id: 3, name: "Trinket Tray", category: "Home Décor", price: 1194, short: "Decorative embroidered trinket tray", dimensions: "10 × 10 × 1.5 in", material: "Cotton textile, embroidery thread", description: "A decorative trinket tray designed for jewellery, keepsakes and small essentials.", image: trinketTray, gallery: [trinketTrayDetail1, trinketTrayDetail2] },
  { id: 9, name: "Bottle Cover", category: "Accessories", price: 870, short: "Hand-embroidered bottle cover", dimensions: "27 × 28 cm", material: "Cotton textile, embroidery thread", description: "A bottle cover featuring hand-embroidered Toda-inspired geometric bands.", image: bottleCover, gallery: [bottleCoverDetail1, bottleCoverDetail2] },
  { id: 10, name: "Coaster Set", category: "Home Décor", price: 1980, short: "A set of framed embroidered motifs", dimensions: "12.5 × 12.5 × 1 cm", material: "Cotton textile, embroidery thread, wooden frames", description: "A set of framed geometric embroideries showcasing traditional Toda-inspired motifs.", image: embroideredCoasters, gallery: [embroideredCoastersDetail1, embroideredCoastersDetail2] },
  { id: 11, name: "Cutlery Roll", category: "Table Accessories", price: 960, short: "Hand-embroidered cutlery roll", dimensions: "18 × 12 in", material: "Cotton textile, embroidery thread", description: "A practical cutlery roll finished with hand-embroidered Toda-inspired patterns.", image: cutleryRoll, gallery: [cutleryRollDetail1, cutleryRollDetail2] },
  { id: 12, name: "Tray", category: "Home Décor", price: 5000, short: "Embroidered wooden serving tray", dimensions: "31.5 × 25 × 31.5 cm", material: "Wood, cotton textile, embroidery thread", description: "A wooden tray with an embroidered textile base and traditional geometric motifs.", image: embroideredTray, gallery: [embroideredTrayDetail1, embroideredTrayDetail2] },
  { id: 13, name: "Basket Liner", category: "Home Décor", price: 3030, short: "Hand-embroidered basket liner", dimensions: "35 × 26 × 15 cm", material: "Cotton textile, embroidery thread", description: "A fabric basket liner featuring hand-embroidered geometric motifs and decorative tassels.", image: basketLiner, gallery: [basketLinerDetail1, basketLinerDetail2] },
  { id: 14, name: "Napkin Set", category: "Table Accessories", price: 780, short: "Hand-embroidered napkin set", dimensions: "8 × 8 in", material: "Cotton textile, embroidery thread", description: "A set of cotton napkins finished with traditional Toda-inspired embroidery.", image: napkinSet, gallery: [napkinSetDetail1, napkinSetDetail2] },
  { id: 15, name: "Tissue Holder", category: "Home Décor", price: 560.78, short: "Hand-embroidered tissue holder", dimensions: "5.5 × 3.5 in", material: "Cotton textile, embroidery thread", description: "A compact tissue holder finished with traditional Toda-inspired embroidery.", image: tissueHolder, gallery: [tissueHolderDetail1, tissueHolderDetail2] },
  { id: 16, name: "Table Cloth", category: "Table Linen", price: 2364.7, short: "Toda embroidered table cloth", dimensions: "120 cm diameter × 75 cm drop", material: "Cotton textile, embroidery thread", description: "A table cloth featuring a hand-embroidered Toda-inspired border.", image: tableCloth, gallery: [tableClothDetail1] },
  { id: 17, name: "Chair Cover", category: "Home Décor", price: 2195.7, short: "Hand-embroidered chair cover", dimensions: "16.5 × 16.5 × 14.5 in", material: "Cotton textile, embroidery thread", description: "A chair cover decorated with a central geometric embroidery and patterned border.", image: chairCover }
];
