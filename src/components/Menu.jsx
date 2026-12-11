import { useState } from 'react';
import './Menu.css';

const Menu = () => {
  const [selectedCategory, setSelectedCategory] = useState('hot-beverages');

  const menuCategories = [
    { id: 'hot-beverages', name: 'Hot Beverages', icon: '☕' },
    { id: 'smoothie', name: 'Smoothie', icon: '🥤', badge: 'BUY ONE GET ONE' },
    { id: 'soda', name: 'Soda', icon: '🥃', badge: 'BUY ONE GET ONE' },
    { id: 'soft-drink', name: 'Soft Drink', icon: '🧃', badge: 'BUY ONE GET ONE' },
    { id: 'main-course', name: 'Main Course', icon: '🍛' },
    { id: 'special-fried-rice', name: 'Millance Café Special Fried Rice', icon: '🍚' },
    { id: 'special-fried-noodles', name: 'Millance Café Special Fried Noodles', icon: '🍜' },
    { id: 'soup', name: 'Soup Items', icon: '🍲' },
    { id: 'special-snacks', name: 'Millance Special Snacks', icon: '🍟' },
    { id: 'diamond-special', name: 'Diamond Millance Special', icon: '💎' },
    { id: 'lollipop', name: 'Type of Lollipop', icon: '🍗' },
    { id: 'fingers', name: 'Type of Fingers', icon: '🥢' },
    { id: 'cold-shake', name: 'Cold Drink Shake (Bobo)', icon: '🥛' },
    { id: 'mojito', name: 'Mojito', icon: '🍹', badge: 'BUY ONE GET ONE' },
    { id: 'milkshake', name: 'Milkshake', icon: '🥤', badge: 'BUY ONE GET ONE' },
    { id: 'sandwich', name: 'Sandwich', icon: '🥪' },
    { id: 'burger', name: 'Burger', icon: '🍔' },
    { id: 'bread-omelette', name: 'Bread Omelette', icon: '🍳' },
    { id: 'gulabjamun-icecream', name: 'Gulabjamun with Ice Cream', icon: '🍧' },
    { id: 'premium-icecream', name: 'Premium Ice Cream', icon: '🍨' },
    { id: 'plain-icecream', name: 'Plain Ice Cream Bowl', icon: '🍦' },
    { id: 'millance-special-icecream', name: 'Millance Special', icon: '⭐' },
    { id: 'pizza', name: 'Pizza (7 Inches)', icon: '🍕' }
  ];

  const menuItems = {
    'hot-beverages': [
      { name: 'Black Tea', price: '₹10', image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400' },
      { name: 'Milk Tea', price: '₹10', image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=400' },
      { name: 'Tea + 4 Biscuits ⭐', price: '₹15', image: 'https://images.unsplash.com/photo-1555881725-7c8c3f3e3f3e?w=400' },
      { name: 'Filter Coffee', price: '₹20', image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400' },
      { name: 'Ginger Tea', price: '₹20', image: 'https://images.unsplash.com/photo-1597318181249-d8a76371d33a?w=400' },
      { name: 'Elaichi Tea', price: '₹20', image: 'https://images.unsplash.com/photo-1563822249366-7b3031b92e05?w=400' },
      { name: 'Masala Tea', price: '₹20', image: 'https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=400' },
      { name: 'Lemon Tea', price: '₹20', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
      { name: 'Green Tea', price: '₹20', image: 'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=400' },
      { name: 'Rose Tea', price: '₹25', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400' },
      { name: 'Boost', price: '₹30', image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400' },
      { name: 'Horlicks', price: '₹30', image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400' },
      { name: 'Badam Milk', price: '₹40', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400' }
    ],
    'smoothie': [
      { name: 'Strawberry', price: '₹90', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400' },
      { name: 'Kiwi', price: '₹90', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400' },
      { name: 'Green Apple', price: '₹90', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400' },
      { name: 'Mango', price: '₹90', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
      { name: 'Pine Apple', price: '₹90', image: 'https://images.unsplash.com/photo-1587336182537-f8d1f8e3c59f?w=400' }
    ],
    'soda': [
      { name: 'Lime Soda', price: '₹50', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
      { name: 'Mint Lime Soda', price: '₹60', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' }
    ],
    'soft-drink': [
      { name: '7up 200ml', price: '₹50', image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=400' },
      { name: 'Mirinda 200ml', price: '₹50', image: 'https://images.unsplash.com/photo-1624517452488-04869289c4ca?w=400' },
      { name: 'Cock 200ml', price: '₹50', image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400' },
      { name: 'Sprite 200ml', price: '₹50', image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?w=400' },
      { name: 'Pepsi 200ml', price: '₹50', image: 'https://images.unsplash.com/photo-1629203849960-f99c8e3a149e?w=400' }
    ],
    'main-course': [
      { name: 'Schezwen Egg Fried Rice', price: '₹80', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400' },
      { name: 'Veg Fried Rice', price: '₹80', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
      { name: 'Schezwen Egg Noodles', price: '₹90', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400' },
      { name: 'Mushroom Fried Rice', price: '₹90', image: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=400' },
      { name: 'Panner Fried Rice', price: '₹90', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400' },
      { name: 'Chicken Noodles', price: '₹100', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400' },
      { name: 'Chicken Fried Rice', price: '₹100', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
      { name: 'Schezwen Chicken Noodles', price: '₹110', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400' },
      { name: 'Schezwen Chicken Fried Rice', price: '₹110', image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400' },
      { name: 'Prawn Rice / Noodles', price: '₹130', image: 'https://images.unsplash.com/photo-1633504581786-316c8002b1b2?w=400' }
    ],
    'special-fried-rice': [
      { name: 'Veg Fish Fried Rice', price: '₹100', image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400' },
      { name: 'Veg Chicken Fried Rice', price: '₹100', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400' },
      { name: 'Veg Mutton Fried Rice', price: '₹120', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=400' },
      { name: 'Veg Prawn Fried Rice', price: '₹120', image: 'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=400' }
    ],
    'special-fried-noodles': [
      { name: 'Veg Fish Fried Noodles', price: '₹100', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400' },
      { name: 'Veg Chicken Fried Noodles', price: '₹100', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=400' },
      { name: 'Veg Mutton Fried Noodles', price: '₹120', image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400' },
      { name: 'Veg Prawn Fried Noodles', price: '₹120', image: 'https://images.unsplash.com/photo-1633504581786-316c8002b1b2?w=400' }
    ],
    'soup': [
      { name: 'Hot & Sour Veg Soup', price: '₹49', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' },
      { name: 'Mancho Veg Soup', price: '₹49', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400' },
      { name: 'Sweet Corn Veg Soup', price: '₹49', image: 'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400' },
      { name: 'Hot & Sour Chicken Soup', price: '₹59', image: 'https://images.unsplash.com/photo-1588566565463-180a5b2090d2?w=400' },
      { name: 'Mancho Chicken Soup', price: '₹59', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400' },
      { name: 'Sweet Corn Chicken Soup', price: '₹59', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' }
    ],
    'special-snacks': [
      { name: 'French Fries', price: '₹69', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400' },
      { name: 'Mexican Smile', price: '₹69', image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400' },
      { name: 'Aloo Tikki', price: '₹69', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400' },
      { name: 'Onion Ring', price: '₹69', image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=400' },
      { name: 'Masala Fries', price: '₹79', image: 'https://images.unsplash.com/photo-1630431341973-02e1c8ddb553?w=400' }
    ],
    'diamond-special': [
      { name: 'Veg Fish 65', price: '₹119', image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400' },
      { name: 'Veg Chicken 65', price: '₹119', image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400' },
      { name: 'Veg Mutton 65', price: '₹129', image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400' },
      { name: 'Veg Prawn 65', price: '₹139', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400' }
    ],
    'lollipop': [
      { name: 'Chicken Lollipop', price: '₹149', image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400' },
      { name: 'Crab Lollipop', price: '₹179', image: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400' }
    ],
    'fingers': [
      { name: 'Veg Finger', price: '₹70', image: 'https://images.unsplash.com/photo-1626804475297-41608ea09aeb?w=400' },
      { name: 'Fish Finger', price: '₹80', image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400' },
      { name: 'Chicken Finger', price: '₹90', image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=400' }
    ],
    'cold-shake': [
      { name: 'Rose Milk', price: '₹50', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400' },
      { name: 'Badam Milk', price: '₹50', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400' },
      { name: 'Cold Coffee', price: '₹70', image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400' },
      { name: 'Cool Boost', price: '₹70', image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400' },
      { name: 'Cool Horlicks', price: '₹70', image: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=400' }
    ],
    'mojito': [
      { name: 'Orange Mojito', price: '₹70', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400' },
      { name: 'Rose Mojito', price: '₹80', image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400' },
      { name: 'Strawberry Mojito', price: '₹80', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400' },
      { name: 'Mango Mojito', price: '₹80', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
      { name: 'Pineapple Mojito', price: '₹80', image: 'https://images.unsplash.com/photo-1587336182537-f8d1f8e3c59f?w=400' },
      { name: 'Kiwi Mojito', price: '₹90', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400' },
      { name: 'Green Apple Mojito', price: '₹90', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400' },
      { name: 'Blueberry Mojito', price: '₹90', image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=400' },
      { name: 'Blackcurrant Mojito', price: '₹90', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784170?w=400' },
      { name: 'Cranberry Mojito', price: '₹100', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' }
    ],
    'milkshake': [
      { name: 'Strawberry', price: '₹80', image: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=400' },
      { name: 'Kiwi', price: '₹80', image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?w=400' },
      { name: 'Greenapple', price: '₹80', image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400' },
      { name: 'Mango', price: '₹80', image: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=400' },
      { name: 'Pineapple', price: '₹80', image: 'https://images.unsplash.com/photo-1587336182537-f8d1f8e3c59f?w=400' },
      { name: 'Blueberry', price: '₹90', image: 'https://images.unsplash.com/photo-1565689157206-0fddef7589a2?w=400' },
      { name: 'Blackcurrant', price: '₹90', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784170?w=400' },
      { name: 'Carberry', price: '₹100', image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=400' },
      { name: 'Kiwi + Greenapple', price: '₹100', image: 'https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=400' },
      { name: 'Roseberry', price: '₹100', image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400' }
    ],
    'sandwich': [
      { name: 'Coleslaw Sandwich', price: '₹79', image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400' },
      { name: 'Tandoori Panner Sandwich', price: '₹89', image: 'https://images.unsplash.com/photo-1619740455993-9e0c47c3f39e?w=400' },
      { name: 'Creamy Corn Cheese Sandwich', price: '₹89', image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?w=400' },
      { name: 'Mushroom Pepper Sandwich', price: '₹99', image: 'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=400' }
    ],
    'burger': [
      { name: 'Classic Veg Burger', price: '₹89', image: 'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400' },
      { name: 'Periperi Chicken Burger', price: '₹99', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400' },
      { name: 'Schezwen Crunch Chicken Burger', price: '₹109', image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400' },
      { name: 'Double Batty Chicken Burger', price: '₹119', image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400' }
    ],
    'bread-omelette': [
      { name: 'Classic Bread Omelette', price: '₹50', image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=400' },
      { name: 'Cheese Bread Omelette', price: '₹60', image: 'https://images.unsplash.com/photo-1593759608979-18f6d6a4f7a2?w=400' },
      { name: 'Mushroom Bread Omelette', price: '₹70', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' },
      { name: 'Chicken Bread Omelette', price: '₹80', image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400' }
    ],
    'gulabjamun-icecream': [
      { name: 'Strawberry with Gulabjamun', price: '₹70', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Vennila with Gulabjamun', price: '₹80', image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400' },
      { name: 'Chocolate with Gulabjamun', price: '₹100', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400' },
      { name: 'Mango with Gulabjamun', price: '₹100', image: 'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=400' },
      { name: 'Pineapple with Gulabjamun', price: '₹100', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
      { name: 'Blackcurrant with Gulabjamun', price: '₹120', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Butterscotch with Gulabjamun', price: '₹120', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400' },
      { name: 'Fig & Honey with Gulabjamun', price: '₹120', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' },
      { name: 'Fruit with Gulabjamun', price: '₹130', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Tatti with Gulabjamun', price: '₹130', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400' }
    ],
    'premium-icecream': [
      { name: 'Strawberry with Brownie', price: '₹90', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Chocolate with Brownie', price: '₹100', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400' },
      { name: 'Vennila with Brownie', price: '₹100', image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400' },
      { name: 'Mango with Brownie', price: '₹130', image: 'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=400' },
      { name: 'Butterscotch with Brownie', price: '₹120', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400' },
      { name: 'Pista with Brownie', price: '₹120', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' },
      { name: 'Blackcurrant with Brownie', price: '₹130', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Fig with Brownie', price: '₹140', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' },
      { name: 'Tutty with Brownie', price: '₹140', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400' },
      { name: 'Fruit with Brownie', price: '₹140', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' }
    ],
    'plain-icecream': [
      { name: 'Strawberry', price: '₹50', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Vennila', price: '₹60', image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400' },
      { name: 'Chocolate', price: '₹70', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400' },
      { name: 'Pista', price: '₹80', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' },
      { name: 'Mango', price: '₹80', image: 'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=400' },
      { name: 'Pineapple', price: '₹80', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
      { name: 'Fruit + Bunch', price: '₹90', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Fig & Honey', price: '₹90', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' }
    ],
    'millance-special-icecream': [
      { name: 'Strawberry + Dry Fruit + Topping', price: '₹70', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' },
      { name: 'Vennila + Dry Fruit + Topping', price: '₹80', image: 'https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=400' },
      { name: 'Chocolate + Dry Fruit + Topping', price: '₹90', image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400' },
      { name: 'Pista + Dry Fruit + Topping', price: '₹100', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' },
      { name: 'Butterscotch + Dry Fruit + Topping', price: '₹100', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400' },
      { name: 'Fig & Honey + Dry Fruit + Topping', price: '₹120', image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=400' },
      { name: 'Mango + Dry Fruit + Topping', price: '₹120', image: 'https://images.unsplash.com/photo-1570197571499-166b36435e9f?w=400' },
      { name: 'Pineapple + Dry Fruit + Topping', price: '₹120', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400' },
      { name: 'Blackcurrant + Dry Fruit + Topping', price: '₹120', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400' }
    ],
    'pizza': [
      { name: 'Classic Margherita Pizza', price: '₹149', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400' },
      { name: 'Veg Supreme Pizza', price: '₹199', image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=400' },
      { name: 'Veg Chicken (Tock) Pizza', price: '₹210', image: 'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=400' },
      { name: 'Extra Cheese', price: '₹20', image: 'https://images.unsplash.com/photo-1486444540383-20fe1b1a76fc?w=400' }
    ]
  };

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <h2 className="section-title center">Our Menu</h2>
        
        <div className="menu-container">
          {/* Category Navigation */}
          <div className="menu-categories">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <span className="category-icon">{category.icon}</span>
                <span className="category-name">{category.name}</span>
              </button>
            ))}
          </div>

          {/* Menu Items Display */}
          <div className="menu-items">
            <h3 className="menu-category-title">
              {menuCategories.find(c => c.id === selectedCategory)?.name}
              {menuCategories.find(c => c.id === selectedCategory)?.badge && (
                <span className="offer-badge">{menuCategories.find(c => c.id === selectedCategory)?.badge}</span>
              )}
            </h3>
            <div className="menu-grid">
              {menuItems[selectedCategory]?.map((item, index) => (
                <div key={index} className="menu-item" style={{ animationDelay: `${index * 0.1}s` }}>
                  {item.image && (
                    <div className="menu-item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                  )}
                  <div className="menu-item-info">
                    <h4>{item.name}</h4>
                    <p className="menu-price">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
