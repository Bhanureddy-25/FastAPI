
import mysql.connector
from dotenv import dotenv_values
from fastapi import FastAPI, HTTPException, Depends, Response
from pydantic import BaseModel, Field
from decimal import Decimal
from pathlib import Path
from typing import Annotated


# 1. Load environment variables

env_file = Path(__file__).resolve().with_name(".env")
print(env_file)

if not env_file.is_file():
    raise SystemExit(f".env file not found at {env_file}")

config = dotenv_values(env_file)

required = ("DB_USER", "DB_PASSWORD", "DB_NAME")
missing = [key for key in required if not config.get(key)]

if missing:
    raise SystemExit(
        f"Missing or empty settings in .env: {', '.join(missing)}"
    )


app = FastAPI(title="E-Commerce Product API - MYSQL")


# 2. Pydantic models

class ProductCreate(BaseModel):
    model_config = {"extra": "forbid"}

    name: str = Field(min_length=2, max_length=50)
    price: Decimal = Field(
        gt=0, max_digits=10, decimal_places=2
    )
    stock: int = Field(ge=0)


class ProductPatch(BaseModel):
    model_config = {"extra": "forbid"}

    name: str | None = Field(
        default=None, min_length=2, max_length=50
    )
    price: Decimal | None = Field(
        default=None, gt=0, max_digits=10, decimal_places=2
    )
    stock: int | None = Field(default=None, ge=0)


class Product(BaseModel):
    id: int
    name: str
    price: Decimal
    stock: int


# 3. Database connection

def get_db():
    connection = mysql.connector.connect(
        host=config.get("DB_HOST", "localhost"),
        port=int(config.get("DB_PORT") or 3306),
        user=config["DB_USER"],
        password=config["DB_PASSWORD"],
        database=config["DB_NAME"],
    )

    try:
        yield connection
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


database = Annotated[
    mysql.connector.MySQLConnection,
    Depends(get_db)
]


# 4. Home API

@app.get("/")
def home():
    return {"message": "Welcome to E-commerce MYSQL API"}


# 5. GET all products

@app.get("/products", response_model=list[Product])
def list_products(db: database):

    with db.cursor(dictionary=True) as cursor:
        cursor.execute(
            "SELECT id, name, price, stock FROM products ORDER BY id"
        )

        return cursor.fetchall()


# 6. POST - Create product

@app.post(
    "/products",
    response_model=Product,
    status_code=201
)
def create_product(data: ProductCreate, db: database):

    try:
        with db.cursor() as cursor:
            cursor.execute(
                """
                INSERT INTO products(name, price, stock)
                VALUES (%s, %s, %s)
                """,
                (data.name, data.price, data.stock)
            )

            product_id = cursor.lastrowid

        db.commit()

        return Product(id=product_id, **data.model_dump())

    except Exception:
        db.rollback()
        raise


# 7. Common update function

def save_products(
    product_id: int,
    changes: dict,
    db: database
) -> Product:

    try:
        with db.cursor(dictionary=True) as cursor:

            # Get existing product
            cursor.execute(
                """
                SELECT id, name, price, stock
                FROM products
                WHERE id = %s
                FOR UPDATE
                """,
                (product_id,)
            )

            current = cursor.fetchone()

            if current is None:
                raise HTTPException(
                    status_code=404,
                    detail="Product not found"
                )

            # Merge existing data with new data
            updated = Product.model_validate({
                **current,
                **changes
            })

            # Update product
            cursor.execute(
                """
                UPDATE products
                SET name = %s, price = %s, stock = %s
                WHERE id = %s
                """,
                (
                    updated.name,
                    updated.price,
                    updated.stock,
                    product_id
                )
            )

        db.commit()

        return updated

    except Exception:
        db.rollback()
        raise


# 8. PUT - Replace complete product

@app.put(
    "/products/{product_id}",
    response_model=Product
)
def replace_product(
    product_id: int,
    data: ProductCreate,
    db: database
):

    return save_products(
        product_id,
        data.model_dump(),
        db
    )


# 9. PATCH - Update selected fields

@app.patch(
    "/products/{product_id}",
    response_model=Product
)
def update_product(
    product_id: int,
    data: ProductPatch,
    db: database
):

    changes = data.model_dump(exclude_unset=True)

    if not changes:
        raise HTTPException(
            status_code=422,
            detail="Send at least one field to update"
        )

    if any(value is None for value in changes.values()):
        raise HTTPException(
            status_code=422,
            detail="Updated fields cannot be null"
        )

    return save_products(
        product_id,
        changes,
        db
    )


# 10. DELETE - Delete product

@app.delete(
    "/products/{product_id}",
    status_code=204
)
def delete_products(
    product_id: int,
    db: database
):

    try:
        with db.cursor() as cursor:

            cursor.execute(
                "DELETE FROM products WHERE id = %s",
                (product_id,)
            )

            if cursor.rowcount == 0:
                raise HTTPException(
                    status_code=404,
                    detail="Product not found"
                )

        db.commit()

    except Exception:
        db.rollback()
        raise

    return Response(status_code=204)


# 11. Run application

if __name__ == "__main__":
    import uvicorn

    uvicorn.run(app, port=8003)
