const BOOKS = [
  {
    id: 'b1',
    name: 'Atomic Habits',
    author: 'James Clear',
    price: 499,
    category: 'fiction',
    rating: 4.8,
    isbn: '9780735211292',
    description:
      'A practical guide to building good habits, breaking bad ones, and making small changes that create remarkable results.'
  },
  {
    id: 'b2',
    name: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 399,
    category: 'fiction',
    rating: 4.7,
    isbn: '9780061122415',
    description:
      'A timeless story about following your dreams, listening to your heart, and discovering your personal legend.'
  },
  {
    id: 'b3',
    name: 'Rich Dad Poor Dad',
    author: 'Robert T. Kiyosaki',
    price: 450,
    category: 'nonfiction',
    rating: 4.6,
    isbn: '9781612680194',
    description:
      'A classic personal-finance book about money, investing, assets, liabilities, and financial independence.'
  },
  {
    id: 'b4',
    name: 'Clean Code',
    author: 'Robert C. Martin',
    price: 699,
    category: 'programming',
    rating: 4.7,
    isbn: '9780132350884',
    description:
      'Practical principles and techniques for writing readable, maintainable, and professional software.'
  },
  {
    id: 'b5',
    name: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    price: 799,
    category: 'programming',
    rating: 4.8,
    isbn: '9780135957059',
    description:
      'A broad collection of timeless software-development practices for programmers at every stage.'
  },
  {
    id: 'b6',
    name: 'HTML and CSS',
    author: 'Jon Duckett',
    price: 599,
    category: 'programming',
    rating: 4.5,
    isbn: '9781118008188',
    description:
      'A visual introduction to HTML and CSS with practical examples for building modern web pages.'
  },
  {
    id: 'b7',
    name: 'JavaScript: The Definitive Guide',
    author: 'David Flanagan',
    price: 899,
    category: 'programming',
    rating: 4.6,
    isbn: '0782120148',
    description:
      'A detailed reference and learning guide to the JavaScript language and the web platform.'
  },
  {
    id: 'b8',
    name: 'Escape From the Carnival of Horrors',
    author: 'Robert Lawrence Stine',
    price: 999,
    category: 'horror',
    rating: 4.8,
    isbn: '9780590553230',
    description:
      'Escape from the Carnival of Horrors is the first book in the Give Yourself Goosebumps gamebook series, and is the first book in the Carnival of Horrors saga.'
  },
  {
    id: 'b9',
    name: 'Nightmare Hall Book of horrors',
    author: 'Diane Hoh',
    price: 849,
    category: 'horror',
    rating: 4.7,
    isbn: '0590483587',
    description:
      'Book of Horrors is the 16th installment in the Nightmare Hall young adult horror series written by Diane Hoh.'
  },
  {
    id: 'b10',
    name: 'Just My Type!',
    author: 'Falon Ballard',
    price: 539,
    category: 'RomCom',
    rating: 4.9,
    isbn: '9781472293497',
    description:
      'Just My Type opens when Lana is getting dumped by her erstwhile boyfriend, Evan, on the day when she expected, instead, a proposal of marriage.'
  },
  {
    id: 'b19',
    name: 'The Perfect Rom-Com',
    author: 'Falon Ballard',
    price: 269,
    category: 'RomCom',
    rating: 4.4,
    isbn: '9798891645356',
    description:
      'The Perfect Rom-Com is a heartwarming tale of love, friendship, and second chances.'
  },
  {
    id: 'b21',
    name: 'How to Love Your Neighbour',
    author: 'Sophie Sullivan',
    price: 499,
    category: 'RomCom',
    rating: 4.7,
    isbn: '9781472280749',
    description:
      'The Perfect Rom-Com is a heartwarming tale of love, friendship, and second chances.'
  },
  {
    id: 'b20',
    name: 'To Sir, with Love Their Online Chemistry Is Nothing Compared to Their Offline Rivalry in This Sparkling Enemies-To-lovers Rom-com!',
    author: 'Lauren Layne',
    price: 139,
    category: 'RomCom',
    rating: 4.6,
    isbn: '9781472275325',
    description:
      'To Sir, with Love Their Online Chemistry Is Nothing Compared to Their Offline Rivalry in This Sparkling Enemies-To-lovers Rom-com!'
  },
  {
    id: 'b11',
    name: 'Verbal & Non-Verbal Reasoning',
    author: 'R.S. Aggarwal',
    price: 399,
    category: 'placement',
    rating: 4.4,
    isbn: '9788121905534',
    description:
      'Practice-oriented reasoning material useful for aptitude tests, placements, and competitive exams.'
  },
  {
    id: 'b12',
    name: 'Quantitative Aptitude',
    author: 'R.S. Aggarwal',
    price: 549,
    category: 'placement',
    rating: 4.5,
    isbn: '9352534026',
    description:
      'A comprehensive collection of quantitative aptitude concepts, shortcuts, solved examples, and practice.'
  },
  {
    id: 'b13',
    name: 'Bhagavad Gita',
    author: 'Eknath Easwaran',
    price: 349,
    category: 'devotional',
    rating: 4.9,
    isbn: '9781586380199',
    description:
      'A readable translation and commentary on the Bhagavad Gita focused on practical wisdom and daily life.'
  },
  {
    id: 'b14',
    name: 'Ikigai',
    author: 'Héctor García & Francesc Miralles',
    price: 399,
    category: 'nonfiction',
    rating: 4.5,
    isbn: '9780143130727',
    description:
      'An exploration of purpose, habits, community, and the Japanese concept of a meaningful life.'
  },
  {
    id: 'b15',
    name: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    price: 299,
    category: 'nonfiction',
    rating: 4.5,
    isbn: '9781585424337',
    description:
      'A classic personal-development book about mindset, goals, persistence, and achievement.'
  },
  {
  id: 'b16',
  name: 'Slappy and other horror stories',
  author: ' Jamie Tolagson, Ted Naifeh, Dave Roman, and Robert Lawrence Stine',
  price: 599,
  category: 'horror',
  rating: 4.7,
  isbn: '9781407163437',
  description:
    'This book is about a bunch of slappys short horror stories that are amazing. R.L.Stine tries to scare us by the character that Slappy plays.'
},
{
  id: 'b17',
  name: 'Dracula',
  author: 'Bram Stoker',
  price: 349,
  category: 'horror',
  rating: 4.6,
  isbn: '9780486411095',
  description:
    'The classic gothic horror story of Count Dracula, Jonathan Harker, and the terrifying events surrounding the mysterious vampire.'
},
{
  id: 'b18',
  name: 'Frankenstein',
  author: 'Mary Shelley',
  price: 299,
  category: 'horror',
  rating: 4.7,
  isbn: '9780486282114',
  description:
    'A timeless gothic tale about a scientist who creates life and faces the tragic consequences of his experiment.'
},
{
  id: 'b22',
  name: 'summer cooking',
  author: ' Elizabeth David, Adrian Daintrey, Ana Alcaina Pérez, and David E',
  price: 439,
  category: 'cooking',
  rating: 4.7,
  isbn: '9780141045832',
  description:
    'Summer cooking focuses on light, fresh meals that require minimal time near a hot stove or oven.'
},
{
  id: 'b23',
  name: 'Classic Indian cooking',
  author: 'Julie Sahni',
  price: 359,
  category: 'cooking',
  rating: 4.2,
  isbn: '0688037216',
  description:
    'A collection of classic Indian recipes that are easy to prepare and full of authentic flavors.'
},
{
  id: 'b24',
  name: 'Vegan Cooking',
  author: 'Eva Batt',
  price: 639,
  category: 'cooking',
  rating: 4.8,
  isbn: '9780007129973',
  description:
    'A collection of vegan recipes that are easy to prepare and full of authentic flavors.'
},
{
  id: 'b25',
  name: 'The House of Hades',
  author: 'Rick Riordan',
  price: 739,
  category: 'kids',
  rating: 4.8,
  isbn: '9780141339184',
  description:
    'Join them in their adventure to stop Gaia and save mount Olympus!'
},
{
  id: 'b27',
  name: 'Avengers: Living Legends',
  author: 'Kurt Busiek',
  price: 849,
  category: 'kids',
  rating: 4.9,
  isbn: '9780785109587',
  description:
    'Avengers: Living Legends" primarily refers to the 2004 Marvel Comics trade paperback collection written by Kurt Busiek and illustrated by George Pérez.'
},
{
  id: 'b28',
  name: 'Strange new world (Saban\'s Power Rangers lost galaxy)',
  author: 'Eliza Willard',
  price: 649,
  category: 'kids',
  rating: 4.8,
  isbn: '9781573510011',
  description:
    'Strange New World" is the third episode of Power Rangers Lost Galaxy, where the team explores an uncharted planet that hides a dangerous secret.'
},
{
  id: 'b26',
  name: 'The tale of Peter Rabbit and other stories',
  author: 'Beatrix Potter',
  price: 549,
  category: 'kids',
  rating: 4.6,
  isbn: '039452845X',
  description:
    'The classic tales of Peter Rabbit, Squirrel Nutkin, Mrs. Tiggy-Winkle, the Tailor of Gloucester'
},
{
  id: 'b29',
  name: 'Elisa the royal adventure fairy',
  author: 'Daisy Meadows',
  price: 219,
  category: 'kids',
  rating: 4.2,
  isbn: '9780545495523',
  description:
    'Fairies and princesses -- a magical combination!'
},
{
  id: 'b30',
  name: 'Real-Life Dragons (Edge Books)',
  author: 'Matt Doeden and Rich Pellegrino',
  price: 519,
  category: 'kids',
  rating: 4.4,
  isbn: '9781429612968',
  description:
    'One of them can even fly. This book brings together the stories of ten real-life dragons, with fascinating facts mixed with some folklore.'
},
]

const CATEGORIES = {
    fiction: {
        label: "Fiction",
        icon: '<i class="fa-solid fa-book-open"></i>'
    },

    nonfiction: {
        label: "Non Fiction",
        icon: '<i class="fa-solid fa-book"></i>'
    },

    programming: {
        label: "Programming",
        icon: '<i class="fa-solid fa-code"></i>'
    },

    cooking: {
        label: "Cooking",
        icon: '<i class="fa-solid fa-utensils"></i>'
    },

    horror: {
        label: "Horror",
        icon: '<i class="fa-solid fa-ghost"></i>'
    },

    RomCom: {
        label: "Rom-Com",
        icon: '<i class="fa-solid fa-heart"></i>'
    },

    placement: {
        label: "Placement",
        icon: '<i class="fa-solid fa-briefcase"></i>'
    },

    kids: {
        label: "Kids",
        icon: '<i class="fa-solid fa-child"></i>'
    },

    devotional: {
        label: "Devotional",
        icon: '<i class="fa-solid fa-hands-praying"></i>'
    },

    newarrivals: {
        label: "New Arrivals",
        icon: '<i class="fa-solid fa-star"></i>'
    }
};

function cover (book) {
  return `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`
}
function money (n) {
  return `₹${Number(n).toLocaleString('en-IN')}`
}
function stars (r) {
  const full = Math.round(r)
  return '★'.repeat(Math.min(5, full)) + '☆'.repeat(Math.max(0, 5 - full))
}
