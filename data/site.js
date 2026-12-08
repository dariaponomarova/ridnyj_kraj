// Загальні дані сайту. Заповніть контакти тут, і вони з'являться на всіх сторінках.
export const site = {
  name: 'Рідний край',
  email: '[ВАША ПОШТА]',
  phone: '[ВАШ ТЕЛЕФОН]',
  address: 'с. Грубна, Дністровський район',
  photoAuthor: '[АВТОР ФОТО]',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=%D0%93%D1%80%D1%83%D0%B1%D0%BD%D0%B0%2C+%D0%A7%D0%B5%D1%80%D0%BD%D1%96%D0%B2%D0%B5%D1%86%D1%8C%D0%BA%D0%B0+%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C',
};

export const nav = [
  { href: '/', label: 'Головна' },
  { href: '/pro-krai/', label: 'Про край' },
  { href: '/pamyatky/', label: "Пам'ятки" },
  { href: '/kultura/', label: 'Культура' },
  { href: '/lyudy/', label: 'Люди' },
  { href: '/marshruty/', label: 'Маршрути' },
];

// Посилання на сторінку пам'яток з уже вибраною місцевістю
export const placeLink = (place) => `/pamyatky/?misce=${encodeURIComponent(place)}`;
