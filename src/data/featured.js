// src/data/featured.js

import kedarkantha from "../assets/images/featured/kedarkantha.jpg";
import rafting from "../assets/images/featured/rafting.jpg";
import valley from "../assets/images/featured/valley-of-flowers.jpg";
import camping from "../assets/images/featured/valley-of-flowers.jpg";
import kuari from "../assets/images/featured/valley-of-flowers.jpg";
import nagtibba from "../assets/images/featured/valley-of-flowers.jpg";
import auli from "../assets/images/featured/valley-of-flowers.jpg";
import harkidun from "../assets/images/featured/valley-of-flowers.jpg";

const featured = [
    {
        id: 1,
        title: "Kedarkantha Trek",
        category: "Treks",
        location: "Uttarkashi",
        duration: "6 Days / 5 Nights",
        price: "₹8,999",
        difficulty: "Moderate",
        rating: 4.9,
        image: kedarkantha,
    },

    {
        id: 2,
        title: "River Rafting",
        category: "Rafting",
        location: "Rishikesh",
        duration: "1 Day",
        price: "₹1,499",
        difficulty: "Easy",
        rating: 4.8,
        image: rafting,
    },

    {
        id: 3,
        title: "Camping & Bonfire",
        category: "Camping",
        location: "Kanatal",
        duration: "2 Days / 1 Night",
        price: "₹2,499",
        difficulty: "Easy",
        rating: 4.8,
        image: camping,
    },

    {
        id: 4,
        title: "Valley of Flowers",
        category: "Treks",
        location: "Chamoli",
        duration: "5 Days / 4 Nights",
        price: "₹10,999",
        difficulty: "Moderate",
        rating: 5.0,
        image: valley,
    },

    {
        id: 5,
        title: "Kuari Pass Trek",
        category: "Treks",
        location: "Joshimath",
        duration: "6 Days / 5 Nights",
        price: "₹9,499",
        difficulty: "Moderate",
        rating: 4.9,
        image: kuari,
    },

    {
        id: 6,
        title: "Nag Tibba Trek",
        category: "Treks",
        location: "Tehri",
        duration: "2 Days / 1 Night",
        price: "₹3,999",
        difficulty: "Easy",
        rating: 4.7,
        image: nagtibba,
    },

    {
        id: 7,
        title: "Auli Adventure",
        category: "Expeditions",
        location: "Auli",
        duration: "3 Days / 2 Nights",
        price: "₹7,999",
        difficulty: "Easy",
        rating: 4.9,
        image: auli,
    },

    {
        id: 8,
        title: "Har Ki Dun Trek",
        category: "Treks",
        location: "Sankri",
        duration: "7 Days / 6 Nights",
        price: "₹11,999",
        difficulty: "Difficult",
        rating: 5.0,
        image: harkidun,
    },
];

export default featured;