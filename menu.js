// Fields: stable ID, name, rupee price, category, vegetarian, description, optional photo index (0–15).
const menu = [
  [0,'Andhra Veg Thali',150,'Meals',true,'Steamed rice, pappu, seasonal curries, rasam, curd and papad.'],
  [1,'Chicken Dum Biryani',250,'Biryani',false,'Fragrant basmati rice slow-cooked with spiced chicken and mint.'],
  [2,'Masala Dosa',70,'Tiffins',true,'Crisp golden dosa filled with potato masala, served with chutney.'],
  [3,'Andhra Chicken Fry',220,'Starters',false,'Fiery chicken tossed with red chilli, garlic and curry leaves.'],
  [4,'Idli',40,'Tiffins',true,'Steamed rice cakes with coconut chutney and sambar.'],
  [5,'Medu Vada',50,'Tiffins',true,'Crispy urad dal fritters with chutney and sambar.'],
  [6,'Pesarattu',65,'Tiffins',true,'Green gram dosa with tangy ginger chutney.'],
  [7,'Poori',60,'Tiffins',true,'Puffed wheat bread with a warm potato curry.'],
  [8,'Paneer Butter Masala',190,'Curries',true,'Soft paneer in a creamy tomato and butter gravy.'],
  [9,'Andhra Chicken Curry',210,'Curries',false,'Chicken simmered in a spicy onion and tomato gravy.'],
  [10,'Gongura Mutton',290,'Curries',false,'Tender mutton with tangy sorrel leaves and green chillies.'],
  [11,'Prawns Fry',260,'Starters',false,'Coastal prawns pan-fried with pepper and curry leaves.'],
  [12,'Veg Biryani',170,'Biryani',true,'Basmati rice layered with vegetables, herbs and whole spices.'],
  [13,'Lemon Rice',80,'Meals',true,'Turmeric rice with fresh lemon, roasted peanuts and mustard seeds.'],
  [14,'Mango Lassi',75,'Drinks',true,'Chilled yogurt blended with sweet mango.'],
  [15,'Gulab Jamun',60,'Desserts',true,'Soft milk dumplings soaked in cardamom syrup.']
].map(([id,name,price,category,veg,description,image=id])=>({id,name,price,category,veg,description,image}))
