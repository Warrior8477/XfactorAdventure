// src/data/categories.js

import camping from "../assets/images/featured/valley-of-flowers.jpg"
import rafting from "../assets/images/featured/valley-of-flowers.jpg"
import stargazing from "../assets/images/featured/valley-of-flowers.jpg"
import camps from "../assets/images/featured/valley-of-flowers.jpg"
import trekking from "../assets/images/featured/valley-of-flowers.jpg"

const categories = [
    {
        id: 1,
        title: "Camping",
        image: camping,
        link: "/adventures?category=camping",
        size: "small",
    },

    {
        id: 2,
        title: "River Rafting",
        image: rafting,
        link: "/adventures?category=rafting",
        size: "small",
    },

    {
        id: 3,
        title: "Stargazing Nights",
        image: stargazing,
        link: "/adventures?category=stargazing",
        size: "large",
    },

    {
        id: 4,
        title: "Adventure Camps",
        image: camps,
        link: "/adventures?category=camps",
        size: "small",
    },

    {
        id: 5,
        title: "Trekking",
        image: trekking,
        link: "/adventures?category=trekking",
        size: "small",
    },
];

export default categories;