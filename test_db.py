from backend.app.database import engine

with engine.connect() as connection:
    print("MySQL connection successful!")
    result = connection.exec_driver_sql("SELECT DATABASE()")
    print("Connected database:", result.scalar())
