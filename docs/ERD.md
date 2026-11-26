```mermaid
erDiagram
    USERS ||--o{ ORDERS : membuat
    ORDERS ||--o{ ORDER_ITEMS : memiliki
    MENUS ||--o{ ORDER_ITEMS : dipesan

    USERS {
        uuid id PK
        varchar name
        varchar email
        varchar password
        enum role
        varchar kelas
        timestamp createdAt
        timestamp updatedAt
    }

    ORDERS {
        uuid id PK
        uuid userId FK
        varchar pickupTime
        int totalPrice
        enum status
        text notes
        timestamp createdAt
        timestamp updatedAt
    }

    ORDER_ITEMS {
        uuid id PK
        uuid orderId FK
        uuid menuId FK
        int quantity
        int priceAtOrder
        int subtotal
    }

    MENUS {
        uuid id PK
        varchar name
        text description
        int price
        int stock
        enum category
        boolean isAvailable
        timestamp createdAt
        timestamp updatedAt
    }

    PRODUCTS {
        int id PK
        varchar name
        text description
        decimal price
        int stock
    }
```
