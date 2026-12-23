from fastapi import FastAPI,HTTPException
from pydantic import BaseModel,Field
import uvicorn
app = FastAPI(title="E-Commerce API")

class ProductInput(BaseModel):
    name : str = Field(min_length=2,max_length=100)
    price : float = Field(gt=0)
    stock : int = Field(ge=0)   
class Product(ProductInput):
    id : int

products: dict[int, Product] = {}

@app.get("/")
def home():
    return {"message": "Welcome to E-Commerce API"}

@app.get("/products", response_model=list[Product])
def list_products():
    return list(products.values())

@app.get("/products/{product_id}", response_model=Product)
def get_product(product_id: int):
    if product_id not in products:
        raise HTTPException(status_code=404,
                            detail="product not Found")
    return products[product_id]

@app.post("/products", response_model=Product)
def create_product(data: ProductInput):
    product_id = len(products) + 1
    product = Product(id=product_id, **data.model_dump())
    products[product_id] = product
    return product

@app.put("/products/{product_id}", response_model=Product)
def update_product(product_id: int, data: ProductInput):
    if product_id not in products:
        raise HTTPException(status_code=404,
                            detail="product not Found")
    product = Product(id=product_id, **data.model_dump())
    products[product_id] = product
    return product


if __name__ == "__main__":
    uvicorn.run(app, port=8001)