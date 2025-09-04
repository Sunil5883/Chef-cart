// src/data/dishes.js
const dishes = [
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Chicken cooked in rich tomato butter gravy.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 1,
    "name": "Butter Chicken",
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "500g"
      },
      {
        "name": "Tomato",
        "quantity": "4 Pc"
      },
      {
        "name": "Butter",
        "quantity": "50g"
      },
      {
        "name": "Cream",
        "quantity": "3 tbsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Slow cooked black lentils with cream and butter.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/Chicken_biryani_muyjqp.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 2,
    "name": "Dal Makhani",
    "ingredients": [
      {
        "name": "Black Lentils",
        "quantity": "200g"
      },
      {
        "name": "Tomato",
        "quantity": "3 Pc"
      },
      {
        "name": "Butter",
        "quantity": "30g"
      },
      {
        "name": "Cream",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "STARTER",
    "type": "VEG",
    "description": "Grilled paneer cubes marinated with spices.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 3,
    "name": "Paneer Tikka",
    "ingredients": [
      {
        "name": "Paneer",
        "quantity": "250g"
      },
      {
        "name": "Curd",
        "quantity": "3 tbsp"
      },
      {
        "name": "Capsicum",
        "quantity": "1 Pc"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Fragrant rice cooked with vegetables and spices.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 4,
    "name": "Veg Biryani",
    "ingredients": [
      {
        "name": "Basmati Rice",
        "quantity": "300g"
      },
      {
        "name": "Carrot",
        "quantity": "1 Pc"
      },
      {
        "name": "Beans",
        "quantity": "50g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Layered rice dish with chicken and spices.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/Chicken_biryani_muyjqp.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 5,
    "name": "Chicken Biryani",
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "500g"
      },
      {
        "name": "Rice",
        "quantity": "300g"
      },
      {
        "name": "Yogurt",
        "quantity": "100g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Crispy dosa stuffed with spiced potato filling.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 6,
    "name": "Masala Dosa",
    "ingredients": [
      {
        "name": "Dosa Batter",
        "quantity": "2 Cup"
      },
      {
        "name": "Potato",
        "quantity": "3 Pc"
      },
      {
        "name": "Onion",
        "quantity": "1 Pc"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "South Indian lentil stew with vegetables and tamarind.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967531/Burger_shpe8t.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 7,
    "name": "Sambar",
    "ingredients": [
      {
        "name": "Toor Dal",
        "quantity": "100g"
      },
      {
        "name": "Drumstick",
        "quantity": "1 Pc"
      },
      {
        "name": "Tamarind",
        "quantity": "20g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "VEG",
    "description": "Soft steamed rice cakes served with chutney and sambar.",
    "image": "https://storage.googleapis.com/chefkartimages/customer_app_assets/star_chef/north_indian.png",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 8,
    "name": "Idli",
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "200g"
      },
      {
        "name": "Urad Dal",
        "quantity": "100g"
      },
      {
        "name": "Salt",
        "quantity": "1 tsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Spicy chicken curry from Chettinad cuisine.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/Chicken_biryani_muyjqp.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 9,
    "name": "Chicken Chettinad",
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "500g"
      },
      {
        "name": "Coconut",
        "quantity": "50g"
      },
      {
        "name": "Spices",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Stir fried rice with vegetables and soy sauce.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 10,
    "name": "Veg Fried Rice",
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "250g"
      },
      {
        "name": "Carrot",
        "quantity": "1 Pc"
      },
      {
        "name": "Beans",
        "quantity": "50g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "STARTER",
    "type": "VEG",
    "description": "Crispy cauliflower tossed in Indo-Chinese sauce.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 11,
    "name": "Gobi Manchurian",
    "ingredients": [
      {
        "name": "Cauliflower",
        "quantity": "200g"
      },
      {
        "name": "Soy Sauce",
        "quantity": "2 tbsp"
      },
      {
        "name": "Onion",
        "quantity": "1 Pc"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "STARTER",
    "type": "VEG",
    "description": "Crispy rolls stuffed with veggies.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 12,
    "name": "Spring Rolls",
    "ingredients": [
      {
        "name": "Cabbage",
        "quantity": "100g"
      },
      {
        "name": "Carrot",
        "quantity": "1 Pc"
      },
      {
        "name": "Spring Roll Sheets",
        "quantity": "6 Pc"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Juicy chicken pieces marinated in spices and grilled.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 101,
    "name": "Chicken Tikka",
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "300g"
      },
      {
        "name": "Yogurt",
        "quantity": "3 tbsp"
      },
      {
        "name": "Spices",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Minced mutton skewered and grilled with spices.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 102,
    "name": "Mutton Seekh Kebab",
    "ingredients": [
      {
        "name": "Mutton Mince",
        "quantity": "250g"
      },
      {
        "name": "Onion",
        "quantity": "1 Pc"
      },
      {
        "name": "Spices",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Fish cubes marinated and grilled in tandoor style.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 103,
    "name": "Fish Tikka",
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "300g"
      },
      {
        "name": "Yogurt",
        "quantity": "2 tbsp"
      },
      {
        "name": "Lemon Juice",
        "quantity": "1 tbsp"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Crispy fried prawns in light batter.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 104,
    "name": "Prawn Tempura",
    "ingredients": [
      {
        "name": "Prawns",
        "quantity": "200g"
      },
      {
        "name": "Flour",
        "quantity": "50g"
      },
      {
        "name": "Oil",
        "quantity": "200ml"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Crispy fried chicken wings in spicy batter.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 105,
    "name": "Chicken Lollipop",
    "ingredients": [
      {
        "name": "Chicken Wings",
        "quantity": "6 Pc"
      },
      {
        "name": "Corn Flour",
        "quantity": "3 tbsp"
      },
      {
        "name": "Soy Sauce",
        "quantity": "1 tbsp"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Whole chicken marinated with yogurt and spices, roasted in tandoor.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 106,
    "name": "Tandoori Chicken",
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "500g"
      },
      {
        "name": "Yogurt",
        "quantity": "4 tbsp"
      },
      {
        "name": "Spices",
        "quantity": "3 tbsp"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Chilled shrimps served with tangy cocktail sauce.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 107,
    "name": "Shrimp Cocktail",
    "ingredients": [
      {
        "name": "Shrimp",
        "quantity": "200g"
      },
      {
        "name": "Lemon",
        "quantity": "1 Pc"
      },
      {
        "name": "Cocktail Sauce",
        "quantity": "3 tbsp"
      }
    ]
  },
  {
    "categoryId": 2,
    "mealType": "STARTER",
    "type": "NON-VEG",
    "description": "Pan-fried mutton patties with spices.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/dal_makhani_girfkx.jpg",
    "category": {
      "id": 2,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "STARTER",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 108,
    "name": "Mutton Shami Kebab",
    "ingredients": [
      {
        "name": "Mutton Mince",
        "quantity": "250g"
      },
      {
        "name": "Chana Dal",
        "quantity": "50g"
      },
      {
        "name": "Spices",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Spicy chicken dish in Chinese style sauce.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/Chicken_biryani_muyjqp.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 13,
    "name": "Chilli Chicken",
    "ingredients": [
      {
        "name": "Chicken",
        "quantity": "400g"
      },
      {
        "name": "Capsicum",
        "quantity": "1 Pc"
      },
      {
        "name": "Soy Sauce",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Creamy pasta in Alfredo sauce.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 14,
    "name": "Pasta Alfredo",
    "ingredients": [
      {
        "name": "Pasta",
        "quantity": "200g"
      },
      {
        "name": "Cream",
        "quantity": "50ml"
      },
      {
        "name": "Cheese",
        "quantity": "30g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Classic Italian pizza with cheese and tomato.",
      "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/Chicken_biryani_muyjqp.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
    "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 15,
    "name": "Pizza Margherita",
    "ingredients": [
      {
        "name": "Pizza Base",
        "quantity": "1 Pc"
      },
      {
        "name": "Tomato Sauce",
        "quantity": "3 tbsp"
      },
      {
        "name": "Mozzarella",
        "quantity": "100g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "VEG",
    "description": "Toasted sandwich filled with veggies.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 16,
    "name": "Grilled Sandwich",
    "ingredients": [
      {
        "name": "Bread",
        "quantity": "2 Pc"
      },
      {
        "name": "Tomato",
        "quantity": "1 Pc"
      },
      {
        "name": "Cheese",
        "quantity": "20g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "VEG",
    "description": "Crispy fried potato sticks.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967531/Burger_shpe8t.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 17,
    "name": "French Fries",
    "ingredients": [
      {
        "name": "Potato",
        "quantity": "3 Pc"
      },
      {
        "name": "Oil",
        "quantity": "200ml"
      },
      {
        "name": "Salt",
        "quantity": "1 tsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "NON-VEG",
    "description": "Juicy chicken burger with lettuce and mayo.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967531/Burger_shpe8t.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 18,
    "name": "Burger",
    "ingredients": [
      {
        "name": "Burger Bun",
        "quantity": "1 Pc"
      },
      {
        "name": "Chicken Patty",
        "quantity": "1 Pc"
      },
      {
        "name": "Lettuce",
        "quantity": "2 Leaf"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Rich chocolate layered cake.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 19,
    "name": "Chocolate Cake",
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "200g"
      },
      {
        "name": "Cocoa",
        "quantity": "50g"
      },
      {
        "name": "Sugar",
        "quantity": "100g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Sweet fried dumplings soaked in sugar syrup.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 20,
    "name": "Gulab Jamun",
    "ingredients": [
      {
        "name": "Khoya",
        "quantity": "200g"
      },
      {
        "name": "Sugar",
        "quantity": "150g"
      },
      {
        "name": "Cardamom",
        "quantity": "2 Pc"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Cottage cheese balls in sweetened milk.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 21,
    "name": "Rasmalai",
    "ingredients": [
      {
        "name": "Paneer",
        "quantity": "200g"
      },
      {
        "name": "Milk",
        "quantity": "500ml"
      },
      {
        "name": "Sugar",
        "quantity": "100g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Cold frozen dessert available in many flavors.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 22,
    "name": "Ice Cream",
    "ingredients": [
      {
        "name": "Milk",
        "quantity": "500ml"
      },
      {
        "name": "Sugar",
        "quantity": "100g"
      },
      {
        "name": "Flavor",
        "quantity": "2 tsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Traditional Indian rice pudding.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 23,
    "name": "Kheer",
    "ingredients": [
      {
        "name": "Rice",
        "quantity": "50g"
      },
      {
        "name": "Milk",
        "quantity": "500ml"
      },
      {
        "name": "Sugar",
        "quantity": "100g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "DESSERT",
    "type": "VEG",
    "description": "Crispy spirals dipped in sugar syrup.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967537/paneer_thikka_ne9fkw.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 24,
    "name": "Jalebi",
    "ingredients": [
      {
        "name": "Flour",
        "quantity": "200g"
      },
      {
        "name": "Sugar",
        "quantity": "150g"
      },
      {
        "name": "Oil",
        "quantity": "200ml"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "VEG",
    "description": "Crispy puris filled with spicy tangy water.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967531/Burger_shpe8t.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 25,
    "name": "Pani Puri",
    "ingredients": [
      {
        "name": "Puris",
        "quantity": "20 Pc"
      },
      {
        "name": "Potato",
        "quantity": "2 Pc"
      },
      {
        "name": "Tamarind Water",
        "quantity": "200ml"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "VEG",
    "description": "Puffed rice mixed with chutneys and veggies.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967531/Burger_shpe8t.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "image": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 26,
    "name": "Bhel Puri",
    "ingredients": [
      {
        "name": "Puffed Rice",
        "quantity": "100g"
      },
      {
        "name": "Onion",
        "quantity": "1 Pc"
      },
      {
        "name": "Tamarind Chutney",
        "quantity": "2 tbsp"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "SIDES",
    "type": "VEG",
    "description": "Spicy mashed vegetables with buttered pav.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967531/Burger_shpe8t.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 27,
    "name": "Pav Bhaji",
    "ingredients": [
      {
        "name": "Pav",
        "quantity": "4 Pc"
      },
      {
        "name": "Potato",
        "quantity": "2 Pc"
      },
      {
        "name": "Tomato",
        "quantity": "2 Pc"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "VEG",
    "description": "Spicy chickpeas with fried bread.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 28,
    "name": "Chole Bhature",
    "ingredients": [
      {
        "name": "Chickpeas",
        "quantity": "200g"
      },
      {
        "name": "Flour",
        "quantity": "150g"
      },
      {
        "name": "Onion",
        "quantity": "1 Pc"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Tangy and spicy fish curry.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967539/Chicken_biryani_muyjqp.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 29,
    "name": "Fish Curry",
    "ingredients": [
      {
        "name": "Fish",
        "quantity": "500g"
      },
      {
        "name": "Coconut Milk",
        "quantity": "200ml"
      },
      {
        "name": "Tamarind",
        "quantity": "20g"
      }
    ]
  },
  {
    "categoryId": 1,
    "mealType": "MAIN COURSE",
    "type": "NON-VEG",
    "description": "Boiled eggs in spicy onion tomato gravy.",
    "image": "https://res.cloudinary.com/dphgeimxp/image/upload/v1756967544/butter_chicken_awfz48.jpg",
    "category": {
      "id": 1,
      "name": "North Indian",
      "images": null,
      "isRecommendedForMealSuggestion": true
    },
    "dishType": "CURRY",
    "forChefit": true,
    "forParty": true,
    "nameHi": "",
    "nameBn": "",
    "id": 30,
    "name": "Egg Curry",
    "ingredients": [
      {
        "name": "Egg",
        "quantity": "4 Pc"
      },
      {
        "name": "Onion",
        "quantity": "2 Pc"
      },
      {
        "name": "Tomato",
        "quantity": "2 Pc"
      }
    ]
  }
];
  
  export default dishes;