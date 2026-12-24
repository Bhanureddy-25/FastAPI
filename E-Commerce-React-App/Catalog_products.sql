show tables;

select * from catalog_products;

INSERT INTO catalog_products(
    name,brand,price,image,category,budget,rating
)values( 
    "Black Desk lamp",
    "Generic",
    899,
    "https://plus.unsplash.com/premium_photo-1770845340130-382f60b3ca6b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "Home & Kitchen",
    "Low",
    4.5
),
( 
    "Kettle",
    "Generic",
    599,
    "https://images.unsplash.com/photo-1594213114663-d94db9b17125?q=80&w=2338&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "Home & Kitchen",
    "Low",
    4.0
);
delete from catalog_products where id=13;