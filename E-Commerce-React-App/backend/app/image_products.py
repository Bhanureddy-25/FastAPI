#import the products from db.json

import json
from contextlib import contextmanager
from pathlib import Path
from database import get_db

def import_products():
    json_path = Path(__file__).resolve().parents[2] / "db.json"
    with json_path.open(encoding="utf-8") as file:
        products=json.load(file)["products"]
    with contextmanager(get_db)() as db,db.cursor() as cursor:
        cursor.execute("SELECT name from catalog_products")
        existing_names = {name for (name,)in cursor.fetchall()}
        rows = [
            (product["name"],
             product["brand"],
             product["price"],
             product['image'],
             product['category'],
             product['budget'],
             product['rating'],)
        for product in products
        if product["name"] not in existing_names
        ]
        if rows:
            cursor.executemany(
                """INSERT INTO CATALOG_PRODUCTS
                (name,brand,price,image,category,budget,rating)
                VALUES(%s,%s,%s,%s,%s,%s,%s)
                """,rows,
            )
            db.commit()
    print(f'Imported {len(rows)} Products')
if __name__ == "__main__":
    import_products()