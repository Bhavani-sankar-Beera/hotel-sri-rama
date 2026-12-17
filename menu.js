// Stable dish ID, name and price in INR. IDs also locate the illustrations.
const dishes = []
function addDishes(category, veg, rows) {
  for (const [id, name, price] of rows) {
    dishes.push({id, name, price, category, veg})
  }
}

addDishes('Starters', true, [
  [0, 'Gobi 65', 149],
  [1, 'Crispy Corn', 169],
  [2, 'Chilli Gobi', 169],
  [3, 'Gobi Manchurian', 179],
  [4, 'Paneer 65', 199],
  [5, 'Chilli Paneer', 219],
  [6, 'Paneer Manchurian', 219],
  [7, 'Mushroom 65', 199],
  [8, 'Chilli Mushroom', 219],
  [9, 'Baby Corn 65', 189],
  [10, 'Baby Corn Manchurian', 199],
  [11, 'Pepper Mushroom', 219]
])
addDishes('Starters', false, [
  [12, 'Chicken 65', 229],
  [13, 'Andhra Chicken Fry', 249],
  [14, 'Chilli Chicken', 239],
  [15, 'Chicken Majestic', 259],
  [16, 'Chicken Manchurian', 239],
  [17, 'Pepper Chicken', 249],
  [18, 'Garlic Chicken', 249],
  [19, 'Ginger Chicken', 249],
  [20, 'Guntur Chicken', 259],
  [21, 'Gongura Chicken Fry', 269],
  [22, 'Chicken Lollipop', 259],
  [23, 'Chicken Pakodi', 229],
  [24, 'Chicken Wings', 269],
  [25, 'Egg 65', 159],
  [26, 'Chilli Egg', 169],
  [27, 'Apollo Fish', 299],
  [28, 'Fish Fry', 279],
  [29, 'Prawns 65', 299]
])
addDishes('Biryanis', true, [
  [30, 'Vegetable Dum Biryani', 179],
  [31, 'Paneer Biryani', 229],
  [32, 'Mushroom Biryani', 219],
  [33, 'Kaju Biryani', 249],
  [34, 'Mixed Veg Biryani', 199],
  [35, 'Ulavacharu Veg Biryani', 249],
  [36, 'Gongura Paneer Biryani', 259],
  [37, 'Soya Biryani', 199]
])
addDishes('Biryanis', false, [
  [38, 'Chicken Dum Biryani', 229],
  [39, 'Chicken Fry Piece Biryani', 249],
  [40, 'Chicken Boneless Biryani', 269],
  [41, 'Chicken Mughlai Biryani', 279],
  [42, 'Chicken Joint Biryani', 229],
  [43, 'Chicken Lollipop Biryani', 289],
  [44, 'Chicken Wings Biryani', 279],
  [45, 'Chicken Keema Biryani', 279],
  [46, 'Gongura Chicken Biryani', 289],
  [47, 'Ulavacharu Chicken Biryani', 299],
  [48, 'Egg Biryani', 179],
  [49, 'Fish Biryani', 299],
  [50, 'Prawns Biryani', 319]
])
addDishes('Meals', true, [
  [51, 'Andhra Veg Meals', 149],
  [52, 'Special Andhra Meals', 179],
  [53, 'South Indian Full Meals', 199],
  [54, 'Mini Veg Meals', 119],
  [55, 'Curd Rice Meal', 119],
  [56, 'Sambar Rice Meal', 129],
  [57, 'Pappu Charu Rice Meal', 149],
  [58, 'Tomato Pappu Meal', 149],
  [59, 'Pulihora Meal', 129],
  [60, 'Ragi Sangati Veg Curry Meal', 199]
])
addDishes('Meals', false, [
  [61, 'Chicken Meals', 229],
  [62, 'Andhra Chicken Curry Meals', 249],
  [63, 'Chicken Fry Meals', 259],
  [64, 'Chicken Pulusu Meals', 239],
  [65, 'Fish Curry Meals', 249],
  [66, 'Fish Fry Meals', 269],
  [67, 'Egg Curry Meals', 169],
  [68, 'Prawns Curry Meals', 299],
  [69, 'Ragi Sangati Chicken Curry', 279],
  [70, 'Gongura Chicken Meals', 269]
])
addDishes('Flavoured Rice', true, [
  [71, 'Jeera Rice', 149],
  [72, 'Ghee Rice', 159],
  [73, 'Lemon Rice', 119],
  [74, 'Tomato Rice', 129],
  [75, 'Pulihora', 119],
  [76, 'Curd Rice', 99],
  [77, 'Tamarind Rice', 119],
  [78, 'Coconut Rice', 129],
  [79, 'Pudina Rice', 149],
  [80, 'Curry Leaf Rice', 149],
  [81, 'Gongura Rice', 159],
  [82, 'Kaju Rice', 199],
  [83, 'Paneer Fried Rice', 199],
  [84, 'Mushroom Fried Rice', 189],
  [85, 'Veg Fried Rice', 169]
])
addDishes('Flavoured Rice', false, [
  [86, 'Egg Fried Rice', 159],
  [87, 'Chicken Fried Rice', 199],
  [88, 'Chicken Schezwan Rice', 219],
  [89, 'Chicken 65 Fried Rice', 249],
  [90, 'Chicken Fry Rice', 239],
  [91, 'Prawns Fried Rice', 279],
  [92, 'Mixed Non-Veg Fried Rice', 299],
  [93, 'Egg Schezwan Rice', 179]
])

// Refresh stale or edited data before it can reach the menu or order totals.
function loadCatalog(source) {
  const catalogKey = 'sri-rama.catalog.v1'
  try {
    const current = JSON.stringify(source)
    const stored = localStorage.getItem(catalogKey)
    if (stored === current) return JSON.parse(stored)
    localStorage.setItem(catalogKey, current)
  } catch {
    // Browsers can block storage or run out of space.
  }
  return source
}
const menu = loadCatalog(dishes)
