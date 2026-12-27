// Your price list. Edit, add or remove entries, then rebuild.
//
// availability: 'available' | 'limited' | 'out'   ('out' cannot be ordered)
// unit:         what the price is for: 'kg', 'bunch', 'piece' ...
// step:         how much each press of + adds
// photo:        a file in public/photos
// large:        optional bigger photo in public/photos, shown when a customer taps the photo
// group:        'flowers' or 'gifts' shows the item in that section (leave out for produce)

export const products = [
  { id: 'beetroot', name: 'Beetroot', price: 4, unit: 'bunch', step: 1, availability: 'available', photo: 'beetroot.jpg' },
  { id: 'coriander', name: 'Coriander', price: 3, unit: 'bunch', step: 1, availability: 'available', photo: 'coriander.jpg' },
  { id: 'spinach', name: 'Spinach', price: 3.5, unit: 'bunch', step: 1, availability: 'available', photo: 'spinach.jpg' },
  { id: 'courgette', name: 'Courgettes', price: 7, unit: 'kg', step: 0.5, availability: 'available', photo: 'courgette.jpg' },
  { id: 'eggplant', name: 'Eggplant', price: 9, unit: 'kg', step: 0.5, availability: 'available', photo: 'eggplant.jpg' },
  { id: 'spring-onion', name: 'Spring onions', price: 3, unit: 'bunch', step: 1, availability: 'available', photo: 'spring-onion.jpg' },
  { id: 'chilli', name: 'Chillies', price: 25, unit: 'kg', step: 0.25, availability: 'available', photo: 'chilli.jpg' },
  { id: 'capsicum', name: 'Capsicum', price: 9.5, unit: 'kg', step: 0.5, availability: 'available', photo: 'capsicum.jpg' },
  { id: 'rock-melon', name: 'Rock melon', price: 4, unit: 'piece', step: 1, availability: 'available', photo: 'rock-melon.jpg' },
  { id: 'watermelon', name: 'Watermelon', price: 8, unit: 'piece', step: 1, availability: 'available', photo: 'watermelon.jpg' },
  { id: 'potato', name: 'Agria potatoes', price: 3, unit: 'kg', step: 0.5, availability: 'available', photo: 'potato.jpg' },
  { id: 'daikon', name: 'Daikon radish', price: 3.5, unit: 'piece', step: 1, availability: 'available', photo: 'daikon.jpg' },
  { id: 'radish', name: 'Radishes (small bunch)', price: 3, unit: 'bunch', step: 1, availability: 'available', photo: 'radish.jpg' },
  { id: 'pak-choi', name: 'Pak choi', price: 3, unit: 'bunch', step: 1, availability: 'available', photo: 'pak-choi.jpg' },
  { id: 'avocado', name: 'Avocados', price: 2.5, unit: 'piece', step: 1, availability: 'available', photo: 'avocado.jpg' },
  { id: 'strawberry', name: 'Strawberries', price: 6, unit: 'punnet', step: 1, availability: 'available', photo: 'strawberry.jpg' },
  { id: 'bouquet-1', group: 'flowers', name: 'Pink dahlia bouquet', price: 15, unit: 'bouquet', step: 1, availability: 'available', photo: 'flowers-1.jpg', large: 'flowers-1-large.jpg' },
  { id: 'bouquet-2', group: 'flowers', name: 'Magenta dahlia bouquet', price: 15, unit: 'bouquet', step: 1, availability: 'available', photo: 'flowers-2.jpg', large: 'flowers-2-large.jpg' },
  { id: 'bouquet-3', group: 'flowers', name: 'White agapanthus bouquet', price: 15, unit: 'bouquet', step: 1, availability: 'available', photo: 'flowers-3.jpg', large: 'flowers-3-large.jpg' },
  { id: 'bouquet-4', group: 'flowers', name: 'Yellow alstroemeria bouquet', price: 15, unit: 'bouquet', step: 1, availability: 'available', photo: 'flowers-4.jpg', large: 'flowers-4-large.jpg' },
  { id: 'gift-bottle-mini', group: 'gifts', name: 'Mini floral gift bottle', price: 25, unit: 'bottle', step: 1, availability: 'available', photo: 'gift-bottle-mini.jpg', large: 'gift-bottle-mini-large.jpg' },
]
