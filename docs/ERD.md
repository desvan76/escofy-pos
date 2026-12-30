# Escofy ERD

```mermaid
erDiagram
  users ||--o{ orders : "creates"
  users ||--o{ payments : "receives"
  categories ||--o{ menus : "has"
  dining_tables |o--o{ orders : "hosts"
  orders ||--o{ order_items : "contains"
  menus ||--o{ order_items : "ordered in"
  orders ||--o| payments : "paid by"

  users {
    int id PK
    string name
    string username UK
    string passwordHash
    enum role "ADMIN, CASHIER"
    boolean isActive
    timestamptz createdAt
    timestamptz updatedAt
  }
  categories {
    int id PK
    string name UK
    timestamptz createdAt
    timestamptz updatedAt
  }
  menus {
    int id PK
    int categoryId FK
    string name
    int price
    string description "optional"
    string imageUrl "optional"
    boolean isAvailable
    boolean isArchived
    timestamptz createdAt
    timestamptz updatedAt
  }
  dining_tables {
    int id PK
    int number UK
    int capacity
    timestamptz createdAt
    timestamptz updatedAt
  }
  orders {
    int id PK
    enum type "DINE_IN, TAKEAWAY"
    enum status "OPEN, COMPLETED, CANCELLED"
    enum paymentStatus "UNPAID, PAID"
    int tableId FK "null for takeaway"
    int createdById FK
    timestamptz createdAt
    timestamptz updatedAt
    timestamptz completedAt "optional"
    timestamptz cancelledAt "optional"
  }
  order_items {
    int id PK
    int orderId FK
    int menuId FK
    string menuName "snapshot"
    int unitPrice "snapshot"
    int quantity
    string note "optional"
  }
  payments {
    int id PK
    int orderId FK,UK
    int cashierId FK
    string invoiceNumber UK
    int totalAmount
    int amountReceived
    int changeAmount
    timestamptz paidAt
  }
```

## Design decisions

- **Price snapshot:** `order_items` stores `menuName` and `unitPrice`, so later price changes don't affect existing orders.
- **One OPEN order per table:** enforced by a partial unique index, so it holds even if two cashiers save at once.
- **One payment per order:** `payments.orderId` is unique.
- **Menu archiving:** sold menus are flagged with `isArchived` instead of deleted.
- **Table status** is not stored; it is derived from whether an OPEN order exists.
- **Money** is stored as integer rupiah.