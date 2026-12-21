// Your price list. Edit, add or remove entries, then rebuild.
//
// availability: 'available' | 'limited' | 'out'   ('out' cannot be ordered)
// unit:         what the price is for: 'kg', 'bunch', 'piece' ...
// step:         how much each press of + adds
// photo:        a file in public/photos

export const products = [
  { id: 'tomato', name: 'Tomatoes', price: 7.5, unit: 'kg', step: 0.5, availability: 'available', photo: 'tomato.jpg' },
  { id: 'potato', name: 'Potatoes', price: 3, unit: 'kg', step: 0.5, availability: 'available', photo: 'potato.jpg' },
  { id: 'onion', name: 'Onions', price: 3, unit: 'kg', step: 0.5, availability: 'available', photo: 'onion.jpg' },
  { id: 'carrot', name: 'Carrots', price: 3, unit: 'kg', step: 0.5, availability: 'available', photo: 'carrot.jpg' },
  { id: 'spinach', name: 'Spinach', price: 3.5, unit: 'bunch', step: 1, availability: 'limited', photo: 'spinach.jpg' },
  { id: 'cauliflower', name: 'Cauliflower', price: 4.5, unit: 'piece', step: 1, availability: 'available', photo: 'cauliflower.jpg' },
  { id: 'okra', name: 'Okra', price: 22, unit: 'kg', step: 0.5, availability: 'out', photo: 'okra.jpg' },
  { id: 'eggplant', name: 'Eggplant', price: 9, unit: 'kg', step: 0.5, availability: 'available', photo: 'eggplant.jpg' },
  { id: 'capsicum', name: 'Green capsicum', price: 9.5, unit: 'kg', step: 0.5, availability: 'limited', photo: 'capsicum.jpg' },
  { id: 'cucumber', name: 'Cucumbers', price: 2.5, unit: 'piece', step: 1, availability: 'available', photo: 'cucumber.jpg' },
]
