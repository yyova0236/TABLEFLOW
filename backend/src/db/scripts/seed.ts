import mongoose, {Types} from "mongoose";

// these paths need to be in exactly this form to run the script separately from the app
// ignore the warning when commiting
//
//models
import { DishModel, IDish } from "../models/Dishes";
import { DishTagModel, IDishTag } from "../models/DishTag";
import { StaffModel } from "@/db";
import { TableModel } from "@/db";
import { BookingModel } from "@/db";
import { OpeningHoursModel } from "../models/OpeningHours";
import { IMenuCategory, MenuCategoryModel } from "@/db";
import {BookingStatus, OrderItemStatus} from "../enums";

// data
import {categories, staff, tables, dishTags, openingHours} from "./seedData";

import {getDatabase} from "@/utils";
import {Dish_DishTagModel} from "@/db/models/Dish_DishTags";
import {GuestModel} from "@/db";
import {OrderItemsModel} from "@/db/models/OrderItems";

const DATABASE = getDatabase();

async function seed() {
  await mongoose.connect(DATABASE);

  await MenuCategoryModel.insertMany(categories);
  await StaffModel.insertMany(staff);
  await TableModel.insertMany(tables);
  await DishTagModel.insertMany(dishTags);
  await OpeningHoursModel.insertMany(openingHours);

  // --- Dishes ---
  const c1 = await MenuCategoryModel.findOne({sort_order: 1}).exec() as IMenuCategory;
  const c2 = await MenuCategoryModel.findOne({sort_order: 2}).exec() as IMenuCategory;
  const c3 = await MenuCategoryModel.findOne({sort_order: 3}).exec() as IMenuCategory;
  const c4 = await MenuCategoryModel.findOne({sort_order: 4}).exec() as IMenuCategory;
  const c5 = await MenuCategoryModel.findOne({sort_order: 5}).exec() as IMenuCategory;
  const c6 = await MenuCategoryModel.findOne({sort_order: 6}).exec() as IMenuCategory;
  const c7 = await MenuCategoryModel.findOne({sort_order: 7}).exec() as IMenuCategory;
  const c8 = await MenuCategoryModel.findOne({sort_order: 8}).exec() as IMenuCategory;
  const c9 = await MenuCategoryModel.findOne({sort_order: 9}).exec() as IMenuCategory;
  const c10 = await MenuCategoryModel.findOne({sort_order: 10}).exec() as IMenuCategory;
  const c11 = await MenuCategoryModel.findOne({sort_order: 11}).exec() as IMenuCategory;
  const c12 = await MenuCategoryModel.findOne({sort_order: 12}).exec() as IMenuCategory;

  const dishes: Partial<IDish>[] = [
    // --- Starters (1) ---
    {
      name: "Bruschetta Classic",
      description: "A toasted rustic bread slice topped with fresh diced tomatoes, fragrant basil, extra-virgin olive oil, and a hint of garlic. Light, aromatic, and perfect as a first bite.",
      photo_url: "https://images.unsplash.com/photo-1604908811892-070c6b07d5c0",
      price: 6.50,
      prep_time_minutes: 10,
      category_id: c1._id as Types.ObjectId
    },
    {
      name: "Garlic Bread",
      description: "Warm, crispy baguette brushed with creamy garlic butter and herbs, baked until golden and aromatic. A simple classic everyone loves.",
      photo_url: "https://images.unsplash.com/photo-1604908554161-95c1e5f97565",
      price: 4.90,
      prep_time_minutes: 7,
      category_id: c1._id as Types.ObjectId
    },
    {
      name: "Mozzarella Sticks",
      description: "Breaded mozzarella fried to a crispy golden crust and served with a rich homemade marinara dip. Crunchy outside, perfectly melty inside.",
      photo_url: "https://images.unsplash.com/photo-1587764373650-02e2a2e60181",
      price: 7.90,
      prep_time_minutes: 12,
      category_id: c1._id as Types.ObjectId
    },

    // --- Soups (2) ---
    {
      name: "Tomato Cream Soup",
      description: "Smooth and velvety tomato soup prepared with ripe tomatoes, basil, cream, and a touch of garlic. Comforting and full of flavor.",
      photo_url: "https://images.unsplash.com/photo-1547592166-23ac45744acd",
      price: 5.90,
      prep_time_minutes: 15,
      category_id: c2._id as Types.ObjectId
    },
    {
      name: "Chicken Noodle Soup",
      description: "A warm homemade broth filled with tender chicken pieces, soft noodles, carrots, celery, and aromatic herbs. Classic comfort food.",
      photo_url: "https://images.unsplash.com/photo-1604908177096-e3d03f7956dc",
      price: 6.90,
      prep_time_minutes: 20,
      category_id: c2._id as Types.ObjectId
    },
    {
      name: "Mushroom Soup",
      description: "Creamy soup made with fresh champignons, onions, garlic, and herbs, blended until silky with a rich earthy aroma.",
      photo_url: "https://images.unsplash.com/photo-1603133872878-684f85f4f52f",
      price: 6.50,
      prep_time_minutes: 18,
      category_id: c2._id as Types.ObjectId
    },

    // --- Main dishes (3) ---
    {
      name: "Grilled Salmon",
      description: "Fresh salmon fillet grilled to a tender texture, served with lemon-butter sauce and herbs. A light yet flavorful fish dish.",
      photo_url: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
      price: 17.90,
      prep_time_minutes: 25,
      category_id: c3._id as Types.ObjectId
    },
    {
      name: "Chicken Schnitzel",
      description: "Traditional German-style schnitzel made from breaded chicken breast fried until crispy and golden, served with a slice of lemon.",
      photo_url: "https://images.unsplash.com/photo-1625945278433-c9f28cf383e1",
      price: 14.50,
      prep_time_minutes: 20,
      category_id: c3._id as Types.ObjectId
    },
    {
      name: "Beef Steak",
      description: "A juicy grilled beef steak seasoned with salt, black pepper, and rosemary. Cooked to your preferred doneness.",
      photo_url: "https://images.unsplash.com/photo-1551183053-bf91a1d81141",
      price: 22.90,
      prep_time_minutes: 30,
      category_id: c3._id as Types.ObjectId
    },

    // --- Side dishes (4) ---
    {
      name: "French Fries",
      description: "Golden, crispy fries lightly salted. Perfect with any main dish or on their own.",
      photo_url: "https://images.unsplash.com/photo-1546793665-c74683f339c1",
      price: 3.50,
      prep_time_minutes: 10,
      category_id: c4._id as Types.ObjectId
    },
    {
      name: "Steamed Vegetables",
      description: "A mix of broccoli, carrots, and zucchini steamed gently to retain flavor and vitamins, lightly seasoned with herbs.",
      photo_url: "https://images.unsplash.com/photo-1556912998-c57cc6b63cd7",
      price: 4.90,
      prep_time_minutes: 12,
      category_id: c4._id as Types.ObjectId
    },
    {
      name: "Mashed Potatoes",
      description: "Creamy mashed potatoes made with butter and a splash of milk, whipped until smooth and fluffy.",
      photo_url: "https://images.unsplash.com/photo-1604152135912-04a022e23696",
      price: 4.50,
      prep_time_minutes: 15,
      category_id: c4._id as Types.ObjectId
    },

    // --- Salads (5) ---
    {
      name: "Caesar Salad",
      description: "Crisp romaine lettuce, crunchy croutons, parmesan flakes, and creamy Caesar dressing. A timeless classic.",
      photo_url: "https://images.unsplash.com/photo-1568152950566-c1bf43f4ab28",
      price: 9.50,
      prep_time_minutes: 12,
      category_id: c5._id as Types.ObjectId
    },
    {
      name: "Greek Salad",
      description: "Fresh salad with feta cheese, kalamata olives, tomatoes, cucumbers, onions, and olive oil. Bright and refreshing.",
      photo_url: "https://images.unsplash.com/photo-1610630148569-bddcb36cefcb",
      price: 8.90,
      prep_time_minutes: 10,
      category_id: c5._id as Types.ObjectId
    },
    {
      name: "Tuna Salad",
      description: "Mixed greens topped with tuna, sweet corn, tomatoes, and house dressing. Light, nutritious, and filling.",
      photo_url: "https://images.unsplash.com/photo-1611250188496-ac32a545fd6c",
      price: 10.90,
      prep_time_minutes: 12,
      category_id: c5._id as Types.ObjectId
    },

    // --- Burgers (6) ---
    {
      name: "Classic Beef Burger",
      description: "Juicy beef patty with lettuce, tomato, cheddar cheese, pickles, and house burger sauce inside a toasted bun.",
      photo_url: "https://images.unsplash.com/photo-1550547660-d9450f859349",
      price: 11.90,
      prep_time_minutes: 15,
      category_id: c6._id as Types.ObjectId
    },
    {
      name: "Chicken Burger",
      description: "Crispy breaded chicken fillet with lettuce and creamy mayo in a soft bun. Simple and delicious.",
      photo_url: "https://images.unsplash.com/photo-1606756790138-0dfc0b1f12d1",
      price: 10.90,
      prep_time_minutes: 14,
      category_id: c6._id as Types.ObjectId
    },
    {
      name: "Veggie Burger",
      description: "Plant-based patty with tomato, lettuce, pickles, and vegan sauce. Flavorful and satisfying.",
      photo_url: "https://images.unsplash.com/photo-1603048297172-c92544798c6e",
      price: 10.50,
      prep_time_minutes: 15,
      category_id: c6._id as Types.ObjectId
    },

    // --- Pizza (7) ---
    {
      name: "Margherita",
      description: "Classic pizza with tomato sauce, fresh mozzarella, and basil, baked in a stone oven for a light crispy crust.",
      photo_url: "https://images.unsplash.com/photo-1548365328-2196ee34f939",
      price: 9.90,
      prep_time_minutes: 15,
      category_id: c7._id as Types.ObjectId
    },
    {
      name: "Pepperoni",
      description: "Tomato sauce, mozzarella, and spicy pepperoni slices baked to perfection. A customer favorite.",
      photo_url: "https://images.unsplash.com/photo-1601924582975-7aa1a12e47af",
      price: 11.50,
      prep_time_minutes: 18,
      category_id: c7._id as Types.ObjectId
    },
    {
      name: "Four Cheese",
      description: "A rich blend of mozzarella, gorgonzola, parmesan, and emmental melted on a thin crust. Creamy and aromatic.",
      photo_url: "https://images.unsplash.com/photo-1613564882565-c7bcf03d43d9",
      price: 12.50,
      prep_time_minutes: 18,
      category_id: c7._id as Types.ObjectId
    },

    // --- Sauces (8) ---
    {
      name: "Garlic Sauce",
      description: "Creamy garlic dip made fresh daily. Perfect for fries, chicken, or pizza crusts.",
      photo_url: "https://images.unsplash.com/photo-1604908176997-2859dc4fbb60",
      price: 1.50,
      prep_time_minutes: 2,
      category_id: c8._id as Types.ObjectId
    },
    {
      name: "BBQ Sauce",
      description: "Smoky and slightly sweet BBQ sauce with a rich aroma. Great with meats and fries.",
      photo_url: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
      price: 1.50,
      prep_time_minutes: 2,
      category_id: c8._id as Types.ObjectId
    },
    {
      name: "Cheese Sauce",
      description: "Warm melted cheese dip with a smooth and rich texture.",
      photo_url: "https://images.unsplash.com/photo-1621996346565-0168c231e2bc",
      price: 2.00,
      prep_time_minutes: 3,
      category_id: c8._id as Types.ObjectId
    },

    // --- Desserts (9) ---
    {
      name: "Tiramisu",
      description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa.",
      photo_url: "https://images.unsplash.com/photo-1551024709-8f23befc6f87",
      price: 6.90,
      prep_time_minutes: 5,
      category_id: c9._id as Types.ObjectId
    },
    {
      name: "Apple Strudel",
      description: "Warm flaky pastry filled with apples, cinnamon, and raisins. A traditional Central European dessert.",
      photo_url: "https://images.unsplash.com/photo-1611077852324-7f6a59ab1806",
      price: 5.90,
      prep_time_minutes: 8,
      category_id: c9._id as Types.ObjectId
    },
    {
      name: "Chocolate Lava Cake",
      description: "Soft chocolate cake with a warm molten chocolate center. Rich, indulgent, and perfect for chocolate lovers.",
      photo_url: "https://images.unsplash.com/photo-1604671801902-6245a95f7dfe",
      price: 6.50,
      prep_time_minutes: 9,
      category_id: c9._id as Types.ObjectId
    },

    // --- Hot Drinks (10) ---
    {
      name: "Cappuccino",
      description: "Rich espresso topped with thick steamed milk foam. Smooth and aromatic.",
      photo_url: "https://images.unsplash.com/photo-1511920170033-f8396924c348",
      price: 3.50,
      prep_time_minutes: 3,
      category_id: c10._id as Types.ObjectId
    },
    {
      name: "Latte",
      description: "Silky espresso blended with warm milk, creating a creamy and mild coffee drink.",
      photo_url: "https://images.unsplash.com/photo-1511920170033-f8396924c348?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8",
      price: 3.90,
      prep_time_minutes: 3,
      category_id: c10._id as Types.ObjectId
    },
    {
      name: "Hot Chocolate",
      description: "Warm cocoa drink topped with whipped cream, rich and sweet.",
      photo_url: "https://images.unsplash.com/photo-1583394838336-acd977736f90",
      price: 4.20,
      prep_time_minutes: 4,
      category_id: c10._id as Types.ObjectId
    },

    // --- Cold Drinks (11) ---
    {
      name: "Cola",
      description: "Chilled Coca-Cola served in a 0.33L bottle or glass. Refreshing and bubbly.",
      photo_url: "https://images.unsplash.com/photo-1542827633-9bbf63cf0c87",
      price: 2.80,
      prep_time_minutes: 1,
      category_id: c11._id as Types.ObjectId
    },
    {
      name: "Sparkling Water",
      description: "Cold carbonated mineral water, refreshing and crisp.",
      photo_url: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
      price: 2.50,
      prep_time_minutes: 1,
      category_id: c11._id as Types.ObjectId
    },
    {
      name: "Iced Tea Peach",
      description: "Sweet and refreshing peach-flavored iced tea served chilled.",
      photo_url: "https://images.unsplash.com/photo-1497534446932-c925b458314e",
      price: 3.20,
      prep_time_minutes: 1,
      category_id: c11._id as Types.ObjectId
    },

    // --- Alcohol (12) ---
    {
      name: "Beer 0.5L",
      description: "Locally brewed German beer served cold.",
      photo_url: "https://images.unsplash.com/photos/filled-drinking-glass-C2WAYsuv_1M",
      price: 4.50,
      prep_time_minutes: 1,
      category_id: c12._id as Types.ObjectId
    },
    {
      name: "Red Wine Glass",
      description: "A glass of dry red wine with a deep flavor and smooth finish.",
      photo_url: "https://pixabay.com/photos/red-wine-glass-wineglass-red-wine-4468567/",
      price: 5.50,
      prep_time_minutes: 1,
      category_id: c12._id as Types.ObjectId
    },
    {
      name: "White Wine Glass",
      description: "Crisp white wine with a fresh fruity aroma. Served chilled.",
      photo_url: "https://pixabay.com/photos/wine-glass-white-wine-champagne-612826/",
      price: 5.50,
      prep_time_minutes: 1,
      category_id: c12._id as Types.ObjectId
    },
  ];

  await DishModel.insertMany(dishes);

  const d1 = await DishModel.findOne({name: "Bruschetta Classic"}).exec() as IDish;
  const d2 = await DishModel.findOne({name: "Garlic Bread"}).exec() as IDish;
  const d3 = await DishModel.findOne({name: "Mozzarella Sticks"}).exec() as IDish;
  const d4 = await DishModel.findOne({name: "Tomato Cream Soup"}).exec() as IDish;
  const d5 = await DishModel.findOne({name: "Mushroom Soup"}).exec() as IDish;
  const d6 = await DishModel.findOne({name: "Grilled Salmon"}).exec() as IDish;
  const d7 = await DishModel.findOne({name: "Chicken Schnitzel"}).exec() as IDish;
  const d8 = await DishModel.findOne({name: "Beef Steak"}).exec() as IDish;
  const d9 = await DishModel.findOne({name: "French Fries"}).exec() as IDish;
  const d10 = await DishModel.findOne({name: "Steamed Vegetables"}).exec() as IDish;
  const d11 = await DishModel.findOne({name: "Mashed Potatoes"}).exec() as IDish;
  const d12 = await DishModel.findOne({name: "Caesar Salad"}).exec() as IDish;
  const d13 = await DishModel.findOne({name: "Greek Salad"}).exec() as IDish;
  const d14 = await DishModel.findOne({name: "Tuna Salad"}).exec() as IDish;
  const d15 = await DishModel.findOne({name: "Classic Beef Burger"}).exec() as IDish;
  const d16 = await DishModel.findOne({name: "Chicken Burger"}).exec() as IDish;
  const d17 = await DishModel.findOne({name: "Veggie Burger"}).exec() as IDish;
  const d18 = await DishModel.findOne({name: "Margherita"}).exec() as IDish;
  const d19 = await DishModel.findOne({name: "Pepperoni"}).exec() as IDish;
  const d20 = await DishModel.findOne({name: "Four Cheese"}).exec() as IDish;
  const d21 = await DishModel.findOne({name: "Garlic Sauce"}).exec() as IDish;
  const d22 = await DishModel.findOne({name: "BBQ Sauce"}).exec() as IDish;
  const d23 = await DishModel.findOne({name: "Tiramisu"}).exec() as IDish;
  const d24 = await DishModel.findOne({name: "Apple Strudel"}).exec() as IDish;
  const d25 = await DishModel.findOne({name: "Chocolate Lava Cake"}).exec() as IDish;
  const d26 = await DishModel.findOne({name: "Cappuccino"}).exec() as IDish;
  const d27 = await DishModel.findOne({name: "Latte"}).exec() as IDish;
  const d28 = await DishModel.findOne({name: "Hot Chocolate"}).exec() as IDish;
  const d29 = await DishModel.findOne({name: "Cola"}).exec() as IDish;
  const d30 = await DishModel.findOne({name: "Sparkling Water"}).exec() as IDish;
  const d31 = await DishModel.findOne({name: "Iced Tea Peach"}).exec() as IDish;
  const d32 = await DishModel.findOne({name: "Beer 0.5L"}).exec() as IDish;
  const d33 = await DishModel.findOne({name: "Red Wine Glass"}).exec() as IDish;
  const d34 = await DishModel.findOne({name: "White Wine Glass"}).exec() as IDish;

  // --- Dish Tags ---
  const dt1 = await DishTagModel.findOne({name: "vegetarian"}).exec() as IDishTag;
  const dt2 = await DishTagModel.findOne({name: "season"}).exec() as IDishTag;
  const dt3 = await DishTagModel.findOne({name: "hot deal"}).exec() as IDishTag;
  const dt4 = await DishTagModel.findOne({name: "favourite"}).exec() as IDishTag;
  const dt5 = await DishTagModel.findOne({name: "vegan"}).exec() as IDishTag;
  const dt6 = await DishTagModel.findOne({name: "gluten-free"}).exec() as IDishTag;
  const dt7 = await DishTagModel.findOne({name: "lactose-free"}).exec() as IDishTag;
  const dt8 = await DishTagModel.findOne({name: "halal"}).exec() as IDishTag;
  const dt10 = await DishTagModel.findOne({name: "low-carb"}).exec() as IDishTag;
  const dt11 = await DishTagModel.findOne({name: "high-protein"}).exec() as IDishTag;
  const dt12 = await DishTagModel.findOne({name: "nut-free"}).exec() as IDishTag;
  const dt13 = await DishTagModel.findOne({name: "spicy"}).exec() as IDishTag;
  const dt14 = await DishTagModel.findOne({name: "sweet"}).exec() as IDishTag;
  const dt16 = await DishTagModel.findOne({name: "smoky"}).exec() as IDishTag;
  const dt17 = await DishTagModel.findOne({name: "seasonal"}).exec() as IDishTag;
  const dt19 = await DishTagModel.findOne({name: "chef’s special"}).exec() as IDishTag;


  const dish_dishTags = [
    // --- Starters ---
    { dish_id: d1._id, tag_id: dt1._id }, // Bruschetta — vegetarian
    { dish_id: d1._id, tag_id: dt2._id }, // seasonal
    { dish_id: d2._id, tag_id: dt1._id }, // Garlic Bread — vegetarian
    { dish_id: d2._id, tag_id: dt3._id }, // hot deal
    { dish_id: d3._id, tag_id: dt1._id }, // Mozzarella — vegetarian
    { dish_id: d3._id, tag_id: dt4._id }, // favourite

    // --- Soups ---
    { dish_id: d4._id, tag_id: dt1._id }, // Tomato soup — vegetarian
    { dish_id: d4._id, tag_id: dt13._id }, // spicy
    { dish_id: d5._id, tag_id: dt1._id }, // Mushroom soup — vegetarian
    { dish_id: d5._id, tag_id: dt6._id }, // gluten-free

    // --- Main dishes ---
    { dish_id: d6._id, tag_id: dt11._id }, // Salmon — high protein
    { dish_id: d6._id, tag_id: dt10._id }, // low-carb
    { dish_id: d7._id, tag_id: dt8._id },  // Chicken Schnitzel — halal (условно)
    { dish_id: d7._id, tag_id: dt3._id },  // hot deal
    { dish_id: d8._id, tag_id: dt11._id }, // Steak — high protein
    { dish_id: d8._id, tag_id: dt19._id }, // chef's special

    // --- Side dishes ---
    { dish_id: d9._id, tag_id: dt12._id }, // Fries — nut-free
    { dish_id: d9._id, tag_id: dt16._id }, // smoky (условно)
    { dish_id: d10._id, tag_id: dt5._id }, // veggies — vegan
    { dish_id: d10._id, tag_id: dt6._id }, // gluten-free
    { dish_id: d11._id, tag_id: dt1._id }, // mashed potatoes — vegetarian
    { dish_id: d11._id, tag_id: dt7._id }, // lactose-free (если без сливок)

    // --- Salads ---
    { dish_id: d12._id, tag_id: dt10._id }, // Caesar — low carb
    { dish_id: d12._id, tag_id: dt4._id },  // favourite
    { dish_id: d13._id, tag_id: dt1._id },  // Greek — vegetarian
    { dish_id: d13._id, tag_id: dt6._id },  // gluten-free
    { dish_id: d14._id, tag_id: dt11._id }, // Tuna salad — high protein

    // --- Burgers ---
    { dish_id: d15._id, tag_id: dt16._id }, // classic burger — smoky
    { dish_id: d15._id, tag_id: dt3._id },  // hot deal
    { dish_id: d16._id, tag_id: dt8._id },  // chicken burger — halal
    { dish_id: d17._id, tag_id: dt5._id },  // veggie burger — vegan

    // --- Pizza ---
    { dish_id: d18._id, tag_id: dt1._id },  // Margherita — vegetarian
    { dish_id: d18._id, tag_id: dt4._id },  // favourite
    { dish_id: d19._id, tag_id: dt16._id }, // Pepperoni — smoky
    { dish_id: d20._id, tag_id: dt1._id },  // Four cheese — vegetarian

    // --- Sauces ---
    { dish_id: d21._id, tag_id: dt1._id },  // Garlic sauce — vegetarian
    { dish_id: d21._id, tag_id: dt12._id }, // nut-free
    { dish_id: d22._id, tag_id: dt16._id }, // BBQ — smoky
    { dish_id: d22._id, tag_id: dt13._id }, // spicy
    { dish_id: d23._id, tag_id: dt14._id }, // sweet

    // --- Desserts ---
    { dish_id: d23._id, tag_id: dt14._id }, // Tiramisu — sweet
    { dish_id: d24._id, tag_id: dt14._id }, // Apple Strudel — sweet
    { dish_id: d25._id, tag_id: dt14._id }, // Lava Cake — sweet
    { dish_id: d25._id, tag_id: dt4._id },  // favourite

    // --- Hot drinks ---
    { dish_id: d26._id, tag_id: dt12._id }, // Cappuccino — nut-free
    { dish_id: d26._id, tag_id: dt7._id },  // lactose-free (optional)
    { dish_id: d27._id, tag_id: dt12._id }, // Latte — nut-free
    { dish_id: d28._id, tag_id: dt14._id }, // Hot chocolate — sweet

    // --- Cold drinks ---
    { dish_id: d29._id, tag_id: dt12._id }, // Cola — nut-free
    { dish_id: d30._id, tag_id: dt6._id },  // Sparkling water — gluten-free
    { dish_id: d31._id, tag_id: dt2._id },  // Iced tea — seasonal

    // --- Alcohol ---
    { dish_id: d32._id, tag_id: dt17._id }, // Beer — seasonal (локальные сорта)
    { dish_id: d33._id, tag_id: dt19._id }, // Red wine — chef’s special
    { dish_id: d34._id, tag_id: dt19._id }, // White wine — chef’s special
  ];

  await Dish_DishTagModel.insertMany(dish_dishTags);


  // --- Bookings ---
  const t1 = await TableModel.findOne({ name: "T1" });
  const t2 = await TableModel.findOne({ name: "T2" });

  const bookings = [
    { booking_code: "B001", guest_name: "John", guest_email: "john@mail.com", guest_count: 2, reservation_time: new Date(), reservation_end_time: new Date(Date.now()+3600000), status: BookingStatus.available_pending, table_id: t1?._id },
    { booking_code: "B002", guest_name: "Anna", guest_email: "anna@mail.com", guest_count: 4, reservation_time: new Date(), reservation_end_time: new Date(Date.now()+7200000), status: BookingStatus.accepted, table_id: t2?._id },
  ];

  await BookingModel.insertMany(bookings);

  const b1 = await BookingModel.findOne({booking_code: "B001"});
  const b2 = await BookingModel.findOne({booking_code: "B002"});


  const guests = [
    {name: "John", booking_id: b1?._id},
    {name: "Alice", booking_id: b1?._id},
    {name: "Anna", booking_id: b2?._id},
    {name: "Dina", booking_id: b1?._id},
    {name: "Denis", booking_id: b1?._id},
    {name: "Merry", booking_id: b1?._id}
  ]

  await GuestModel.insertMany(guests);

  const g1 = await GuestModel.findOne({name: "John"})
  const g2 = await GuestModel.findOne({name: "Alice"})
  const g3 = await GuestModel.findOne({name: "Anna"})
  const g4 = await GuestModel.findOne({name: "Dina"})
  const g5 = await GuestModel.findOne({name: "Denis"})
  const g6 = await GuestModel.findOne({name: "Merry"})


  const orderItems = [
    {booking_id: b1?._id, dish_id: d1._id, guest_id: g1?._id, quantity: 1, status: OrderItemStatus.served},
    {booking_id: b1?._id, dish_id: d1._id, guest_id: g2?._id, quantity: 1, status: OrderItemStatus.served},
    {booking_id: b2?._id, dish_id: d4._id, guest_id: g3?._id, quantity: 1, status: OrderItemStatus.served},
    {booking_id: b2?._id, dish_id: d4._id, guest_id: g4?._id, quantity: 2, status: OrderItemStatus.served},
    {booking_id: b2?._id, dish_id: d5._id, guest_id: g5?._id, quantity: 1, status: OrderItemStatus.served},
    {booking_id: b2?._id, dish_id: d10._id, guest_id: g6?._id, quantity: 1, status: OrderItemStatus.served}
  ]

  await OrderItemsModel.insertMany(orderItems);

  console.log("DB seeded!");
  await mongoose.disconnect();
}

seed().catch(console.error);
