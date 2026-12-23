import mysql.connector
from dotenv import dotenv_values
from pathlib import Path

env_file = Path(__file__).resolve().with_name(".env")
print(env_file)
if not env_file.is_file():
    raise SystemExit(f".env file is not found at {env_file}")
config = dotenv_values(env_file)
print(config)
required = ("DB_USER", "DB_PASSWORD", "DB_NAME")
missing = [key for key in required if not config.get(key)]
if missing:
    raise SystemExit(f"missing or empty settings in .env:\
                     {','.join(missing)}")


try:
    with mysql.connector.connect(
        host=config.get("DB_HOST"),
        port=int(config.get("DB_PORT")),
        user=config["DB_USER"],
        password=config["DB_PASSWORD"],
        database=config["DB_NAME"],
    ) as connection:
        print("1.MY SQL Connnection Successful")
        with connection.cursor() as cursor:
            cursor.execute("SELECT DATABASE()")
            database = cursor.fetchone()[0]
            print(f"2.Selected Database is :{database}")
            cursor.execute("show tables")
            tables = [row[0] for row in cursor.fetchall()]
            print(f"3.Tables Fetched {tables}")

except mysql.connector.Error as error:
    print(f"MySQL Error: {error}")
