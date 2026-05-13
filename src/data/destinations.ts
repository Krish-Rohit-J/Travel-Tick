export interface TripData {
  id: number;
  city: string;
  country: string;
  price: number;
  rating: string;
  image: string;
  category: string;
  duration: string;
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
}

export const allDestinations: TripData[] = [
  { 
    id: 1, city: "Zermatt", country: "Switzerland", price: 195000, rating: "4.9", image: "/images/switzerland.png", category: "Adventure",
    duration: "5 Days / 4 Nights",
    highlights: ["Scenic Train Ride", "Matterhorn View", "Luxury Spa", "Gourmet Dining"],
    itinerary: [
      { day: 1, title: "Arrival & City Tour", description: "Arrive in Zermatt and explore the car-free village with a local guide." },
      { day: 2, title: "Matterhorn Glacier Paradise", description: "Take the highest cable car in Europe to see breathtaking 360-degree views." },
      { day: 3, title: "Gornergrat Railway", description: "Ride the world's first fully electric cog railway up to 3,089 meters." },
      { day: 4, title: "Alpine Hiking", description: "Enjoy a guided hike through the scenic alpine trails." },
      { day: 5, title: "Departure", description: "Enjoy a final Swiss breakfast before departure." }
    ]
  },
  { 
    id: 2, city: "Ubud", country: "Bali", price: 95000, rating: "4.8", image: "/images/bali.png", category: "Relaxation",
    duration: "6 Days / 5 Nights",
    highlights: ["Yoga Retreat", "Rice Terraces", "Monkey Forest", "Temple Tour"],
    itinerary: [
      { day: 1, title: "Welcome to Bali", description: "Transfer to your luxury jungle resort in Ubud." },
      { day: 2, title: "Tegallalang & Puris", description: "Visit the iconic rice terraces and traditional water temples." },
      { day: 3, title: "Spa & Wellness", description: "A full day dedicated to Balinese massage and wellness." },
      { day: 4, title: "Cultural Cooking", description: "Learn to cook authentic Balinese cuisine in a local home." },
      { day: 5, title: "Monkey Forest", description: "Explore the sacred Monkey Forest sanctuary." },
      { day: 6, title: "Departure", description: "Transfer back to Denpasar airport." }
    ]
  },
  { 
    id: 3, city: "Maafushi", country: "Maldives", price: 285000, rating: "5.0", image: "/images/relaxation.png", category: "Luxury",
    duration: "4 Days / 3 Nights",
    highlights: ["Overwater Villa", "Snorkeling", "Sunset Cruise", "Private Dining"],
    itinerary: [
      { day: 1, title: "Seaplane Transfer", description: "Arrive at your overwater villa via a scenic seaplane ride." },
      { day: 2, title: "Reef Snorkeling", description: "Explore the vibrant coral reefs right from your deck." },
      { day: 3, title: "Sunset Dolphin Cruise", description: "Sail the Indian Ocean searching for dolphins at sunset." },
      { day: 4, title: "Departure", description: "Morning relaxation before your transfer back." }
    ]
  },
  { 
    id: 4, city: "Positano", country: "Italy", price: 220000, rating: "4.9", image: "/images/italy.png", category: "Romantic",
    duration: "5 Days / 4 Nights",
    highlights: ["Amalfi Coast Drive", "Boat Tour", "Wine Tasting", "Cliffside Dining"],
    itinerary: [
      { day: 1, title: "Coastal Arrival", description: "Settle into your cliffside hotel overlooking the Mediterranean." },
      { day: 2, title: "Capri Boat Trip", description: "Take a private boat tour to the island of Capri." },
      { day: 3, title: "Amalfi Drive", description: "Drive along the stunning Amalfi coast stopping at local villages." },
      { day: 4, title: "Pompeii Tour", description: "Take a day trip to the ancient ruins of Pompeii." },
      { day: 5, title: "Arrivederci", description: "Final espresso before heading home." }
    ]
  },
  { 
    id: 5, city: "Kyoto", country: "Japan", price: 165000, rating: "4.7", image: "/images/japan.png", category: "Culture",
    duration: "7 Days / 6 Nights",
    highlights: ["Temple Tour", "Tea Ceremony", "Bamboo Forest", "Geisha District"],
    itinerary: [
      { day: 1, title: "Bullet Train to Kyoto", description: "Arrive and check into your traditional Ryokan." },
      { day: 2, title: "Golden Pavilion", description: "Visit Kinkaku-ji and the surrounding Zen gardens." },
      { day: 3, title: "Arashiyama", description: "Walk through the towering bamboo grove." },
      { day: 4, title: "Fushimi Inari", description: "Hike through the thousands of vermilion torii gates." },
      { day: 5, title: "Tea Ceremony", description: "Experience an authentic Japanese tea ceremony." },
      { day: 6, title: "Gion District", description: "Evening walking tour of the historic Geisha district." },
      { day: 7, title: "Departure", description: "Train back to Tokyo or Osaka for departure." }
    ]
  },
  { 
    id: 6, city: "Reykjavik", country: "Iceland", price: 250000, rating: "4.9", image: "/images/iceland.png", category: "Adventure",
    duration: "5 Days / 4 Nights",
    highlights: ["Northern Lights", "Blue Lagoon", "Golden Circle", "Glacier Hike"],
    itinerary: [
      { day: 1, title: "Blue Lagoon", description: "Soak in the geothermal waters right after landing." },
      { day: 2, title: "Golden Circle", description: "Visit Geysir, Gullfoss waterfall, and Thingvellir National Park." },
      { day: 3, title: "South Coast", description: "See black sand beaches and stunning waterfalls." },
      { day: 4, title: "Glacier Hiking", description: "Strap on crampons for a guided walk on a glacier." },
      { day: 5, title: "Departure", description: "Final morning in Reykjavik before flying out." }
    ]
  },
  { 
    id: 7, city: "Jaipur", country: "India", price: 45000, rating: "4.6", image: "/images/luxury.png", category: "Culture",
    duration: "4 Days / 3 Nights",
    highlights: ["Amber Fort", "City Palace", "Local Bazaars", "Heritage Hotel"],
    itinerary: [
      { day: 1, title: "Pink City Welcome", description: "Arrive and explore the colorful local bazaars." },
      { day: 2, title: "Amber Fort", description: "Morning visit to the majestic Amber Fort." },
      { day: 3, title: "City Palace", description: "Explore the royal residence and Jantar Mantar." },
      { day: 4, title: "Departure", description: "Transfer to airport." }
    ]
  },
  { 
    id: 8, city: "Santorini", country: "Greece", price: 210000, rating: "4.9", image: "/images/relaxation.png", category: "Romantic",
    duration: "5 Days / 4 Nights",
    highlights: ["Oia Sunset", "Volcano Tour", "Wine Tasting", "Caldera View"],
    itinerary: [
      { day: 1, title: "Caldera Views", description: "Settle into your cave hotel in Oia." },
      { day: 2, title: "Catamaran Cruise", description: "Sail around the caldera with snorkeling and BBQ." },
      { day: 3, title: "Wine Tasting", description: "Visit local wineries known for Assyrtiko wine." },
      { day: 4, title: "Akrotiri", description: "Explore the ancient Minoan Bronze Age settlement." },
      { day: 5, title: "Departure", description: "Ferry or flight back to Athens." }
    ]
  },
  { 
    id: 9, city: "Queenstown", country: "New Zealand", price: 290000, rating: "4.8", image: "/images/adventure.png", category: "Adventure",
    duration: "6 Days / 5 Nights",
    highlights: ["Bungee Jumping", "Milford Sound", "Jet Boating", "Alpine Scenery"],
    itinerary: [
      { day: 1, title: "Alpine Arrival", description: "Arrive in the adventure capital of the world." },
      { day: 2, title: "Shotover Jet", description: "Thrilling jet boat ride through the canyons." },
      { day: 3, title: "Milford Sound", description: "Full day trip and cruise of the spectacular fjord." },
      { day: 4, title: "Skyline Gondola", description: "Take the gondola up for views and luge rides." },
      { day: 5, title: "Wine Region", description: "Visit Central Otago wineries for Pinot Noir." },
      { day: 6, title: "Departure", description: "Transfer to airport." }
    ]
  }
];
