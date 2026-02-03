import mongoose, {Types} from "mongoose";
import bcrypt from "bcrypt";

// these paths need to be in exactly this form to run the script separately from the app
// ignore the warning when commiting
//
//models
import {
  DishModel,
  IDish,
  RestaurantModel,
  DishTagModel,
  IDishTag,
  StaffModel, IStaff,
  TableModel,
  BookingModel,
  IMenuCategory,
  MenuCategoryModel,
  OpeningHoursModel
} from "@/db";
import {BookingStatus, OrderItemStatus, StaffRole} from "../enums";

// data
import {categories, tables, dishTags, openingHours, restaurantData} from "./seedData";

import {getDatabase} from "@/utils";
import {Dish_DishTagModel} from "@/db/models/Dish_DishTags";
import {GuestModel} from "@/db";
import {OrderItemsModel} from "@/db/models/OrderItems";

const DATABASE = getDatabase();

async function seed() {
  await mongoose.connect(DATABASE);

  const staff: Partial<IStaff>[] = [
    { name: "Alice", email: "alice@test.com", passwordHash: await bcrypt.hash("hash1", 10), role: StaffRole.manager, photoUrl: "alice.jpg" },
    { name: "Bob", email: "bob@test.com", passwordHash: await bcrypt.hash("hash2", 10), role: StaffRole.waiter, photoUrl: "bob.jpg" },
    { name: "Charlie", email: "charlie@test.com", passwordHash: await bcrypt.hash("hash3", 10), role: StaffRole.waiter, photoUrl: "charlie.jpg" },
    { name: "Dave", email: "dave@test.com", passwordHash: await bcrypt.hash("hash4", 10), role: StaffRole.waiter, photoUrl: "dave.jpg" },
    { name: "kitchen", email: "kitchen@test.com", passwordHash: await bcrypt.hash("hash5", 10), role: StaffRole.kitchen, photoUrl: "kitchen.jpg" },
  ];

  await MenuCategoryModel.insertMany(categories);
  await StaffModel.insertMany(staff);
  await TableModel.insertMany(tables);
  await DishTagModel.insertMany(dishTags);
  await OpeningHoursModel.insertMany(openingHours);
  await RestaurantModel.insertOne(restaurantData);

  // --- Dishes ---
  const c1 = await MenuCategoryModel.findOne({sortOrder: 1}).exec() as IMenuCategory;
  const c2 = await MenuCategoryModel.findOne({sortOrder: 2}).exec() as IMenuCategory;
  const c3 = await MenuCategoryModel.findOne({sortOrder: 3}).exec() as IMenuCategory;
  const c4 = await MenuCategoryModel.findOne({sortOrder: 4}).exec() as IMenuCategory;
  const c5 = await MenuCategoryModel.findOne({sortOrder: 5}).exec() as IMenuCategory;
  const c6 = await MenuCategoryModel.findOne({sortOrder: 6}).exec() as IMenuCategory;
  const c7 = await MenuCategoryModel.findOne({sortOrder: 7}).exec() as IMenuCategory;
  const c8 = await MenuCategoryModel.findOne({sortOrder: 8}).exec() as IMenuCategory;

  const dishes: Partial<IDish>[] = [
    // --- Starters (1) ---
    {
      name: "Bruschetta Classic",
      description: "A toasted rustic bread slice topped with fresh diced tomatoes, fragrant basil, extra-virgin olive oil, and a hint of garlic. Light, aromatic, and perfect as a first bite.",
      photoUrl: "https://i.pinimg.com/1200x/e7/a4/0d/e7a40de3b174c1f0ac8f4d83e93ac1e6.jpg",
      price: 6.50,
      prepTimeMinutes: 10,
      categoryId: c1._id as Types.ObjectId
    },
    {
      name: "Garlic Bread",
      description: "Warm, crispy baguette brushed with creamy garlic butter and herbs, baked until golden and aromatic. A simple classic everyone loves.",
      photoUrl: "https://i.pinimg.com/736x/96/8a/6a/968a6aa782a6a24f3e83dc1d271c20e7.jpg",
      price: 4.90,
      prepTimeMinutes: 7,
      categoryId: c1._id as Types.ObjectId
    },
    {
      name: "Mozzarella Sticks",
      description: "Breaded mozzarella fried to a crispy golden crust and served with a rich homemade marinara dip. Crunchy outside, perfectly melty inside.",
      photoUrl: "https://i.pinimg.com/1200x/04/37/69/043769a5ec2a1fccce6ea05e1c8b5dce.jpg",
      price: 7.90,
      prepTimeMinutes: 12,
      categoryId: c1._id as Types.ObjectId
    },

    // --- Soups (2) ---
    {
      name: "Tomato Cream Soup",
      description: "Smooth and velvety tomato soup prepared with ripe tomatoes, basil, cream, and a touch of garlic. Comforting and full of flavor.",
      photoUrl: "https://i.pinimg.com/1200x/92/46/69/92466958195affc5b7c37b6ef3ae31be.jpg",
      price: 5.90,
      prepTimeMinutes: 15,
      categoryId: c2._id as Types.ObjectId
    },
    {
      name: "Chicken Noodle Soup",
      description: "A warm homemade broth filled with tender chicken pieces, soft noodles, carrots, celery, and aromatic herbs. Classic comfort food.",
      photoUrl: "https://i.pinimg.com/1200x/d1/bf/69/d1bf697e0e9068d9b0089f7746b7ef8a.jpg",
      price: 6.90,
      prepTimeMinutes: 20,
      categoryId: c2._id as Types.ObjectId
    },
    {
      name: "Mushroom Soup",
      description: "Creamy soup made with fresh champignons, onions, garlic, and herbs, blended until silky with a rich earthy aroma.",
      photoUrl: "https://i.pinimg.com/1200x/5f/ba/26/5fba2620ed617fce65b9ad06bed833a0.jpg",
      price: 6.50,
      prepTimeMinutes: 18,
      categoryId: c2._id as Types.ObjectId
    },

    // --- Main dishes (3) ---
    {
      name: "Grilled Salmon",
      description: "Fresh salmon fillet grilled to a tender texture, served with lemon-butter sauce and herbs. A light yet flavorful fish dish.",
      photoUrl: "https://i.pinimg.com/1200x/47/f2/9a/47f29aceb35a897986db48c0193bfa0b.jpg",
      price: 17.90,
      prepTimeMinutes: 25,
      categoryId: c3._id as Types.ObjectId
    },
    {
      name: "Chicken Schnitzel",
      description: "Traditional German-style schnitzel made from breaded chicken breast fried until crispy and golden, served with a slice of lemon.",
      photoUrl: "https://i.pinimg.com/1200x/8d/60/16/8d6016b1596c7ac9bec69b0cec14fbef.jpg",
      price: 14.50,
      prepTimeMinutes: 20,
      categoryId: c3._id as Types.ObjectId
    },
    {
      name: "Beef Steak",
      description: "A juicy grilled beef steak seasoned with salt, black pepper, and rosemary. Cooked to your preferred doneness.",
      photoUrl: "https://i.pinimg.com/736x/af/26/ea/af26ea6af2d91f0370c51b275581677a.jpg",
      price: 22.90,
      prepTimeMinutes: 30,
      categoryId: c3._id as Types.ObjectId
    },

    // --- Side dishes (4) ---
    {
      name: "French Fries",
      description: "Golden, crispy fries lightly salted. Perfect with any main dish or on their own.",
      photoUrl: "https://i.pinimg.com/1200x/57/22/00/57220047fc59da5722f2daf2bf683b67.jpg",
      price: 3.50,
      prepTimeMinutes: 10,
      categoryId: c4._id as Types.ObjectId
    },
    {
      name: "Steamed Vegetables",
      description: "A mix of broccoli, carrots, and zucchini steamed gently to retain flavor and vitamins, lightly seasoned with herbs.",
      photoUrl: "https://i.pinimg.com/736x/cb/a0/a4/cba0a401c96b10344227fa073da943d1.jpg",
      price: 4.90,
      prepTimeMinutes: 12,
      categoryId: c4._id as Types.ObjectId
    },
    {
      name: "Mashed Potatoes",
      description: "Creamy mashed potatoes made with butter and a splash of milk, whipped until smooth and fluffy.",
      photoUrl: "https://i.pinimg.com/1200x/8e/26/98/8e269892ef9781bd66446ea416b2aaae.jpg",
      price: 4.50,
      prepTimeMinutes: 15,
      categoryId: c4._id as Types.ObjectId
    },

    // --- Desserts (5) ---
    {
      name: "Tiramisu",
      description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa.",
      photoUrl: "https://i.pinimg.com/736x/44/9f/d6/449fd604161e2dd379954ebbe1a3c1ba.jpg",
      price: 6.90,
      prepTimeMinutes: 5,
      categoryId: c5._id as Types.ObjectId
    },
    {
      name: "Apple Strudel",
      description: "Warm flaky pastry filled with apples, cinnamon, and raisins. A traditional Central European dessert.",
      photoUrl: "https://i.pinimg.com/1200x/f5/8b/a3/f58ba30af65e95b28e51a183cbfe3505.jpg",
      price: 5.90,
      prepTimeMinutes: 8,
      categoryId: c5._id as Types.ObjectId
    },
    {
      name: "Chocolate Lava Cake",
      description: "Soft chocolate cake with a warm molten chocolate center. Rich, indulgent, and perfect for chocolate lovers.",
      photoUrl: "https://i.pinimg.com/736x/54/1e/43/541e4347b37779d800449d29964d74a3.jpg",
      price: 6.50,
      prepTimeMinutes: 9,
      categoryId: c5._id as Types.ObjectId
    },

    // --- Hot Drinks (6) ---
    {
      name: "Cappuccino",
      description: "Rich espresso topped with thick steamed milk foam. Smooth and aromatic.",
      photoUrl: "https://i.pinimg.com/1200x/f8/26/6c/f8266caea6eb128064d357fd1520519e.jpg",
      price: 3.50,
      prepTimeMinutes: 3,
      categoryId: c6._id as Types.ObjectId
    },
    {
      name: "Latte",
      description: "Silky espresso blended with warm milk, creating a creamy and mild coffee drink.",
      photoUrl: "https://i.pinimg.com/1200x/b8/4c/9d/b84c9db0910aa8247d79b69a4ecd1438.jpg",
      price: 3.90,
      prepTimeMinutes: 3,
      categoryId: c6._id as Types.ObjectId
    },
    {
      name: "Hot Chocolate",
      description: "Warm cocoa drink topped with whipped cream, rich and sweet.",
      photoUrl: "https://i.pinimg.com/1200x/64/ad/14/64ad1417f3264f58a61dbeba9228c766.jpg",
      price: 4.20,
      prepTimeMinutes: 4,
      categoryId: c6._id as Types.ObjectId
    },

    // --- Cold Drinks (7) ---
    {
      name: "Cola",
      description: "Chilled Coca-Cola served in a 0.33L bottle or glass. Refreshing and bubbly.",
      photoUrl: "https://i.pinimg.com/736x/d9/90/b4/d990b4e3fafb7073f2ab7241e48aea0b.jpg",
      price: 2.80,
      prepTimeMinutes: 1,
      categoryId: c7._id as Types.ObjectId
    },
    {
      name: "Sparkling Water",
      description: "Cold carbonated mineral water, refreshing and crisp.",
      photoUrl: "https://i.pinimg.com/1200x/2b/39/e9/2b39e939a01d7594fda6ccc1f62e5cb7.jpg",
      price: 2.50,
      prepTimeMinutes: 1,
      categoryId: c7._id as Types.ObjectId
    },
    {
      name: "Iced Tea Peach",
      description: "Sweet and refreshing peach-flavored iced tea served chilled.",
      photoUrl: "https://i.pinimg.com/1200x/6f/f4/9b/6ff49b5a35cac64ce9f5ac42eaeee973.jpg",
      price: 3.20,
      prepTimeMinutes: 1,
      categoryId: c7._id as Types.ObjectId
    },

    // --- Alcohol (8) ---
    {
      name: "Beer 0.5L",
      description: "Locally brewed German beer served cold.",
      photoUrl: "https://i.pinimg.com/736x/cd/f9/3f/cdf93fcc0a4f9c94e79d8a1f1d6c80e9.jpg",
      price: 4.50,
      prepTimeMinutes: 1,
      categoryId: c8._id as Types.ObjectId
    },
    {
      name: "Red Wine Glass",
      description: "A glass of dry red wine with a deep flavor and smooth finish.",
      photoUrl: "https://i.pinimg.com/736x/7b/fe/23/7bfe2304f3af5dac6f9f78ced023177f.jpg",
      price: 5.50,
      prepTimeMinutes: 1,
      categoryId: c8._id as Types.ObjectId
    },
    {
      name: "White Wine Glass",
      description: "Crisp white wine with a fresh fruity aroma. Served chilled.",
      photoUrl: "https://i.pinimg.com/736x/db/b8/cc/dbb8cc4270f0b1cae9d472dedbce0613.jpg",
      price: 5.50,
      prepTimeMinutes: 1,
      categoryId: c8._id as Types.ObjectId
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
  const d12 = await DishModel.findOne({name: "Tiramisu"}).exec() as IDish;
  const d13 = await DishModel.findOne({name: "Apple Strudel"}).exec() as IDish;
  const d14 = await DishModel.findOne({name: "Chocolate Lava Cake"}).exec() as IDish;
  const d15 = await DishModel.findOne({name: "Cappuccino"}).exec() as IDish;
  const d16 = await DishModel.findOne({name: "Latte"}).exec() as IDish;
  const d17 = await DishModel.findOne({name: "Hot Chocolate"}).exec() as IDish;
  const d18 = await DishModel.findOne({name: "Cola"}).exec() as IDish;
  const d19 = await DishModel.findOne({name: "Sparkling Water"}).exec() as IDish;
  const d20 = await DishModel.findOne({name: "Iced Tea Peach"}).exec() as IDish;
  const d21 = await DishModel.findOne({name: "Beer 0.5L"}).exec() as IDish;
  const d22 = await DishModel.findOne({name: "Red Wine Glass"}).exec() as IDish;
  const d23 = await DishModel.findOne({name: "White Wine Glass"}).exec() as IDish;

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
    { dishId: d1._id, tagId: dt1._id }, // Bruschetta — vegetarian
    { dishId: d1._id, tagId: dt2._id }, // seasonal
    { dishId: d2._id, tagId: dt1._id }, // Garlic Bread — vegetarian
    { dishId: d2._id, tagId: dt3._id }, // hot deal
    { dishId: d3._id, tagId: dt1._id }, // Mozzarella — vegetarian
    { dishId: d3._id, tagId: dt4._id }, // favourite

    // --- Soups ---
    { dishId: d4._id, tagId: dt1._id }, // Tomato soup — vegetarian
    { dishId: d4._id, tagId: dt13._id }, // spicy
    { dishId: d5._id, tagId: dt1._id }, // Mushroom soup — vegetarian
    { dishId: d5._id, tagId: dt6._id }, // gluten-free

    // --- Main dishes ---
    { dishId: d6._id, tagId: dt11._id }, // Salmon — high protein
    { dishId: d6._id, tagId: dt10._id }, // low-carb
    { dishId: d7._id, tagId: dt8._id },  // Chicken Schnitzel — halal (условно)
    { dishId: d7._id, tagId: dt3._id },  // hot deal
    { dishId: d8._id, tagId: dt11._id }, // Steak — high protein
    { dishId: d8._id, tagId: dt19._id }, // chef's special

    // --- Side dishes ---
    { dishId: d9._id, tagId: dt12._id }, // Fries — nut-free
    { dishId: d9._id, tagId: dt16._id }, // smoky (условно)
    { dishId: d10._id, tagId: dt5._id }, // veggies — vegan
    { dishId: d10._id, tagId: dt6._id }, // gluten-free
    { dishId: d11._id, tagId: dt1._id }, // mashed potatoes — vegetarian
    { dishId: d11._id, tagId: dt7._id }, // lactose-free (если без сливок)

    // --- Desserts ---
    { dishId: d12._id, tagId: dt14._id }, // Tiramisu — sweet
    { dishId: d13._id, tagId: dt14._id }, // Apple Strudel — sweet
    { dishId: d14._id, tagId: dt14._id }, // Lava Cake — sweet
    { dishId: d14._id, tagId: dt4._id },  // favourite

    // --- Hot drinks ---
    { dishId: d15._id, tagId: dt12._id }, // Cappuccino — nut-free
    { dishId: d15._id, tagId: dt7._id },  // lactose-free (optional)
    { dishId: d16._id, tagId: dt12._id }, // Latte — nut-free
    { dishId: d17._id, tagId: dt14._id }, // Hot chocolate — sweet

    // --- Cold drinks ---
    { dishId: d18._id, tagId: dt12._id }, // Cola — nut-free
    { dishId: d19._id, tagId: dt6._id },  // Sparkling water — gluten-free
    { dishId: d20._id, tagId: dt2._id },  // Iced tea — seasonal

    // --- Alcohol ---
    { dishId: d21._id, tagId: dt17._id }, // Beer — seasonal (локальные сорта)
    { dishId: d22._id, tagId: dt19._id }, // Red wine — chef's special
    { dishId: d23._id, tagId: dt19._id }, // White wine — chef's special
  ];

  await Dish_DishTagModel.insertMany(dish_dishTags);


  // --- Bookings ---
  const t1 = await TableModel.findOne({ name: "1" });
  const t2 = await TableModel.findOne({ name: "2" });

  if (!t1 || !t2) {
    throw new Error("Tables 1 or 2 not found. Seed aborted.");
  }

  const tablesAll = await TableModel.find();
if (tablesAll && tablesAll[0] && tablesAll[1] && tablesAll[2] && tablesAll[3] && tablesAll[4]) {
  const now = Date.now();

  const bookings = [
    {
      bookingCode: "B001",
      guestName: "Alice Johnson",
      guestEmail: "alice.johnson@mail.com",
      guestCount: 2,
      start: new Date(now - 90 * 60 * 1000), 
      end: new Date(now - 30 * 60 * 1000),   
      status: BookingStatus.noShow,
      tableId: tablesAll[0]._id
    },
    {
      bookingCode: "B002",
      guestName: "Bob Smith",
      guestEmail: "bob.smith@mail.com",
      guestCount: 4,
      start: new Date(now - 30 * 60 * 1000), 
      end: new Date(now + 30 * 60 * 1000),   
      status: BookingStatus.inProgress,
      tableId: tablesAll[1]._id
    },
    {
      bookingCode: "B003",
      guestName: "Charlie Brown",
      guestEmail: "charlie.brown@mail.com",
      guestCount: 1,
      start: new Date(now + 30 * 60 * 1000), 
      end: new Date(now + 90 * 60 * 1000),   
      status: BookingStatus.accepted,
      tableId: tablesAll[2]._id
    },
    {
      bookingCode: "B004",
      guestName: "Diana Prince",
      guestEmail: "diana.prince@mail.com",
      guestCount: 1,
      start: new Date(now + 60 * 60 * 1000), 
      end: new Date(now + 2 * 60 * 60 * 1000), 
      status: BookingStatus.availablePending,
      tableId: tablesAll[3]._id
    },
    {
      bookingCode: "B005",
      guestName: "Ethan Hunt",
      guestEmail: "ethan.hunt@mail.com",
      guestCount: 2,
      start: new Date(now + 90 * 60 * 1000),
      end: new Date(now + 3 * 60 * 60 * 1000), 
      status: BookingStatus.completed,
      tableId: tablesAll[4]._id
    },
    {
      bookingCode: "B006",
      guestName: "Fiona Gallagher",
      guestEmail: "fiona.gallagher@mail.com",
      guestCount: 1,
      start: new Date(now + 15 * 60 * 1000), 
      end: new Date(now + 75 * 60 * 1000),   
      status: BookingStatus.availablePending,
      tableId: tablesAll[0]._id
    },
    {
      bookingCode: "B007",
      guestName: "George Martin",
      guestEmail: "george.martin@mail.com",
      guestCount: 2,
      start: new Date(now - 60 * 60 * 1000), 
      end: new Date(now - 10 * 60 * 1000),   
      status: BookingStatus.noShow,
      tableId: tablesAll[1]._id
    },
    {
      bookingCode: "B008",
      guestName: "Hannah Baker",
      guestEmail: "hannah.baker@mail.com",
      guestCount: 1,
      start: new Date(now + 120 * 60 * 1000), 
      end: new Date(now + 180 * 60 * 1000),   
      status: BookingStatus.accepted,
      tableId: tablesAll[2]._id
    },
    {
      bookingCode: "B009",
      guestName: "Ian Malcolm",
      guestEmail: "ian.malcolm@mail.com",
      guestCount: 2,
      start: new Date(now + 45 * 60 * 1000), 
      end: new Date(now + 105 * 60 * 1000),  
      status: BookingStatus.inProgress,
      tableId: tablesAll[3]._id
    },
    {
      bookingCode: "B010",
      guestName: "Jane Doe",
      guestEmail: "jane.doe@mail.com",
      guestCount: 1,
      start: new Date(now + 10 * 60 * 1000),  
      end: new Date(now + 70 * 60 * 1000),  
      status: BookingStatus.availablePending,
      tableId: tablesAll[4]._id
    }
  ];

  await BookingModel.insertMany(bookings);
}

  const b1 = await BookingModel.findOne({bookingCode: "B001"});
  const b2 = await BookingModel.findOne({bookingCode: "B002"});


  const guests = [
    {name: "John", bookingId: b1?._id},
    {name: "Alice", bookingId: b1?._id},
    {name: "Anna", bookingId: b2?._id},
    {name: "Dina", bookingId: b1?._id},
    {name: "Denis", bookingId: b1?._id},
    {name: "Merry", bookingId: b1?._id}
  ]

  await GuestModel.insertMany(guests);

  const g1 = await GuestModel.findOne({name: "John"})
  const g2 = await GuestModel.findOne({name: "Alice"})
  const g3 = await GuestModel.findOne({name: "Anna"})
  const g4 = await GuestModel.findOne({name: "Dina"})
  const g5 = await GuestModel.findOne({name: "Denis"})
  const g6 = await GuestModel.findOne({name: "Merry"})


  const orderItems = [
    // booking 1 - John
    {bookingId: b1?._id, dishId: d1._id, guestId: g1?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b1?._id, dishId: d4._id, guestId: g1?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b1?._id, dishId: d7._id, guestId: g1?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b1?._id, dishId: d9._id, guestId: g1?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b1?._id, dishId: d18._id, guestId: g1?._id, quantity: 2, status: OrderItemStatus.served},
    
    // booking 1 - Alice
    {bookingId: b1?._id, dishId: d2._id, guestId: g2?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b1?._id, dishId: d5._id, guestId: g2?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b1?._id, dishId: d6._id, guestId: g2?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b1?._id, dishId: d10._id, guestId: g2?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b1?._id, dishId: d20._id, guestId: g2?._id, quantity: 1, status: OrderItemStatus.served},
    
    // booking 2 - Anna
    {bookingId: b2?._id, dishId: d3._id, guestId: g3?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d4._id, guestId: g3?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d8._id, guestId: g3?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d11._id, guestId: g3?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d12._id, guestId: g3?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b2?._id, dishId: d22._id, guestId: g3?._id, quantity: 1, status: OrderItemStatus.served},
    
    // booking 2 - Dina
    {bookingId: b2?._id, dishId: d1._id, guestId: g4?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d5._id, guestId: g4?._id, quantity: 1, status: OrderItemStatus.cancelled},
    {bookingId: b2?._id, dishId: d7._id, guestId: g4?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d9._id, guestId: g4?._id, quantity: 2, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d13._id, guestId: g4?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b2?._id, dishId: d19._id, guestId: g4?._id, quantity: 1, status: OrderItemStatus.served},
    
    // Booking 2 - Denis
    {bookingId: b2?._id, dishId: d2._id, guestId: g5?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d4._id, guestId: g5?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d8._id, guestId: g5?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b2?._id, dishId: d10._id, guestId: g5?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b2?._id, dishId: d14._id, guestId: g5?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b2?._id, dishId: d21._id, guestId: g5?._id, quantity: 2, status: OrderItemStatus.served},
    
    // booking 2 - Merry's orders
    {bookingId: b2?._id, dishId: d3._id, guestId: g6?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d5._id, guestId: g6?._id, quantity: 1, status: OrderItemStatus.cancelled},
    {bookingId: b2?._id, dishId: d6._id, guestId: g6?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d11._id, guestId: g6?._id, quantity: 1, status: OrderItemStatus.served},
    {bookingId: b2?._id, dishId: d15._id, guestId: g6?._id, quantity: 1, status: OrderItemStatus.preparing},
    {bookingId: b2?._id, dishId: d23._id, guestId: g6?._id, quantity: 1, status: OrderItemStatus.served}
  ]

  await OrderItemsModel.insertMany(orderItems);

  console.log("DB seeded!");
  await mongoose.disconnect();
}

seed().catch(console.error);
