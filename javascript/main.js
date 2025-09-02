const foodCategories = [
  {
    category: "Burgers",
    items: [
      {
        id: 1,
        title: "Classic Beef Burger",
        price: 10.0,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&h=400&fit=crop",
        description: "Juicy beef burger with lettuce and tomato",
        quantity:1,
        category: "Burgers"
      },
      {
        id: 2,
        title: "Chicken Burger",
        price: 9.0,
        image: "./images/burger.png",
        description: "Crispy chicken burger with mayo",
        quantity:1,
        category: "Burgers"
      },
      {
        id: 3,
        title: "Double Cheese Burger",
        price: 12.5,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop",
        description: "Loaded with double cheese and beef",
        quantity:1,
        category: "Burgers"
      },
      {
        id: 4,
        title: "Vegan Burger",
        price: 11.0,
        image: "https://images.unsplash.com/photo-1615719413546-198b25453f85?w=400&h=400&fit=crop",
        description: "Plant-based burger with avocado",
        quantity:1,
        category: "Burgers"
      },
      {
        id: 5,
        title: "BBQ Burger",
        price: 13.0,
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=400&fit=crop",
        description: "Grilled beef burger with BBQ sauce",
        quantity:1,
        category: "Burgers"
      }
    ]
  },
  {
    category: "Pizza",
    items: [
      {
        id: 6,
        title: "Margherita Pizza",
        price: 14.0,
        image: "./images/pizza.png",
        description: "Classic tomato, cheese, and basil",
        quantity:1,
        category: "Pizza"
      },
      {
        id: 7,
        title: "Pepperoni Pizza",
        price: 16.0,
        image: "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_1280.jpg",
        description: "Loaded with spicy pepperoni",
        quantity:1,
        category: "Pizza"
      },
      {
        id: 8,
        title: "Veggie Pizza",
        price: 15.0,
        image: "./images/veggie-pizza.png",
        description: "Fresh veggies with mozzarella",
        quantity:1,
        category: "Pizza"
      },
      {
        id: 9,
        title: "BBQ Chicken Pizza",
        price: 17.0,
        image: "./images/BBQ-Chicken-pizza.jpg",
        description: "Grilled chicken with BBQ sauce",
        quantity:1,
        category: "Pizza"
      },
      {
        id: 10,
        title: "Cheese Overload Pizza",
        price: 18.0,
        image: "./images/Cheese-pizza.jpg",
        description: "Four types of cheese",
        quantity:1,
        category: "Pizza"
      }
    ]
  },
  {
    category: "Desserts",
    items: [
      {
        id: 11,
        title: "Cheesecake",
        price: 8.5,
        image: "./images/cheesecake.jpg",
        description: "Creamy New York cheesecake",
        quantity:1,
        category: "Desserts"
      },
      {
        id: 12,
        title: "Donuts",
        price: 5.0,
        image: "./images/donuts.jpg",
        description: "Glazed donuts with toppings",
        quantity:1,
        category: "Desserts"
      },
      {
        id: 13,
        title: "Ice Cream",
        price: 6.5,
        image: "./images/ice-cream.jpg",
        description: "Sweet vanilla ice cream",
        quantity:1,
        category: "Desserts"
      },
      {
        id: 14,
        title: "Pancakes",
        price: 8.0,
        image: "./images/pancake.jpg",
        description: "Fluffy pancakes with syrup",
        quantity:1,
        category: "Desserts"
      },
      {
        id: 15,
        title: "Croissant",
        price: 4.5,
        image: "./images/French-Croissants.jpg",
        description: "French butter croissant",
        quantity:1,
        category: "Desserts"
      }
    ]
  },
  {
    category: "Asian Food",
    items: [
      {
        id: 16,
        title: "Sushi Rolls",
        price: 18.0,
        image: "./images/sushi.jpg",
        description: "Fresh sushi with salmon and tuna",
        quantity:1,
        category: "Asian Food"
      },
      {
        id: 17,
        title: "Ramen Noodles",
        price: 9.75,
        image: "./images/Ramen-Noodles.jpg",
        description: "Hot ramen with eggs and pork",
        quantity:1,
        category: "Asian Food"
      },
      {
        id: 18,
        title: "Curry Rice",
        price: 12.75,
        image: "./images/chicken-curry.jpg",
        description: "Spicy Japanese curry rice",
        quantity:1,
        category: "Asian Food"
      },
      {
        id: 19,
        title: "Biryani",
        price: 14.0,
        image: "./images/biryani.jpg",
        description: "Indian spiced rice with chicken",
        quantity:1,
        category: "Asian Food"
      },
      {
        id: 20,
        title: "Falafel",
        price: 7.5,
        image: "./images/falafel.jpg",
        description: "Middle Eastern falafel balls",
        quantity:1,
        category: "Asian Food"
      }
    ]
  },
  {
    category: "Drinks",
    items: [
      {
        id: 21,
        title: "Fresh Juice",
        price: 4.5,
        image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?w=400&h=400&fit=crop",
        description: "Orange and mixed fruit juice",
        quantity:1,
        category: "Drinks"
      },
      {
        id: 22,
        title: "Milkshake",
        price: 5.0,
        image: "./images/Milkshake.jpg",
        description: "Creamy milkshake with chocolate",
        quantity:1,
        category: "Drinks"
      },
      {
        id: 23,
        title: "Coffee",
        price: 3.0,
        image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=400&h=400&fit=crop",
        description: "Hot brewed coffee",
        quantity:1,
        category: "Drinks"
        
      },
      {
        id: 24,
        title: "Iced Tea",
        price: 3.5,
        image: "./images/icedTea.jpg",
        description: "Refreshing iced tea",
        quantity:1,
        category: "Drinks"
      },
      {
        id: 25,
        title: "Smoothie",
        price: 6.0,
        image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=400&h=400&fit=crop",
        description: "Mixed fruit smoothie",
        quantity:1,
        category: "Drinks"
      }
    ]
  }
];
function read(){
const cardContainer = document.querySelector(".card-container");


foodCategories.forEach((e) => {
    cardContainer.innerHTML += `
      <div class="card flex flex-col items-center border border-yellow-500 rounded-2xl bg-white p-5 shadow-md hover:shadow-xl transition">
          <div class="h-40 w-full flex justify-center items-center overflow-hidden rounded-xl">
              <img src="${e.items[0].image}" alt="${e.items[0].title}" class="object-cover h-full w-full">
          </div>
          
          <h3 class="my-2 font-semibold text-lg">${e.items[0].title}</h3>
          <p class="my-1 text-gray-600">$${e.items[0].price}</p>
          <button onclick="addcard(${e.items[0].id})" class="addButton py-2 px-5 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 transition">Add To Cart</button>
      </>
    `;

});

}

const cartArr = JSON.parse(localStorage.getItem("cartArr")) || [];
const allProduct=foodCategories.flatMap((e)=> e.items)


function addcard(id) {
 
  

  
  let selectElement = allProduct.find((elm) => elm.id === id);

 
  const flag = cartArr.find((e) => e.id === id);

  if (flag) {
   
    flag.quantity++;
  } else {
   
    cartArr.push(selectElement );
  }

  
  localStorage.setItem("cartArr", JSON.stringify(cartArr));
  console.log(cartArr);
  cartItems();
  showAlert("Added successfully");
}

function readCart (){
 

    const cartContainer=document.getElementById("cart-container");
    cartContainer.innerHTML="";
    cartArr.forEach((e,index)=>{
    cartContainer.innerHTML+=`
    <tr class="hover:bg-gray-100">
                <td class=" px-4 py-2">${index+1}</td>
                <td class=" px-4 py-2">
                    <img class="h-16 w-16 mx-auto" src=${e.image} alt="fried chicken">
                </td>
                <td class=" px-4 py-2">${e.title}</td>
                <td class=" px-4 py-2">$${e.price}</td>
                <td class=" px-4 py-2">${e.quantity}</td>
                <td class=" px-4 py-2">
                    <div class="flex flex-row justify-center items-center">
                    <button onclick="decrment(${index})" class="p-3 rounded-l-full bg-gray-200 hover:bg-yellow-500 hover:text-white transition">
                        <i class="fa-solid fa-minus"></i>
                    </button>
                    <button onclick="incrment(${index})" class="p-3 rounded-r-full bg-gray-200 hover:bg-yellow-500 hover:text-white transition">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                    </div>
                </td>
                <td class=" px-4 py-2">$${e.price*e.quantity}</td>
                <td class=" px-4 py-2">
                    <button onclick="deleteItem(${index})" class="addButton py-2 px-5 bg-red-500 hover:bg-red-600 transition rounded-xl text-white">
                    Delete
                    </button>
                </td>
                </tr>
    `
    })
}


function deleteItem(index){
    cartArr.splice(index,1)
    readCart();
    localStorage.setItem("cartArr",JSON.stringify(cartArr));
    totalPrice();
    cartItems();
    showAlert("Deleted!!");
}

function incrment(index){
    cartArr[index].quantity++;
    readCart();
    localStorage.setItem("cartArr",JSON.stringify(cartArr));
    totalPrice();

}

function decrment(index){
    if(cartArr[index].quantity>1){
    cartArr[index].quantity--;
    readCart();
    localStorage.setItem("cartArr",JSON.stringify(cartArr));
    
}else{
    deleteItem(index);
}
totalPrice();
}

function totalPrice(){
    let total =cartArr.reduce((accum,current)=>{
     return   accum+=(current.quantity*current.price);
    },0)
    console.log(total);
    const totalPrices=document.getElementById("totalPrices");
    totalPrices.innerHTML=total;
    readCart();
    localStorage.setItem("cartArr",JSON.stringify(cartArr));
}


function cartItems(){
   let cartItem=document.getElementById("cartItem");
        cartItem.innerHTML=cartArr.length;
        if(cartArr.length>0){
            cartItem.style.backgroundColor='green'
        }
}
cartItems();


function showAlert(message, type = "success") {
  const alertBox = document.getElementById("customAlert");

  // تحديد اللون والأيقونة حسب النوع
  let config = {
    success: { bg: "bg-green-500", icon: "✔️" },
    error: { bg: "bg-red-500", icon: "❌" },
    info: { bg: "bg-blue-500", icon: "ℹ️" }
  };

  let { bg, icon } = config[type] || config.info;

  alertBox.innerHTML = `
    <div class="flex items-center gap-3 ${bg} text-white text-sm font-medium px-5 py-3 rounded-xl shadow-lg transition-all duration-500 transform scale-95 opacity-0 animate-fade-slide">
      <span class="text-lg">${icon}</span>
      <span>${message}</span>
    </div>
  `;

  alertBox.classList.remove("hidden");

  // اخفاء بعد 3 ثواني
  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 3000);
}