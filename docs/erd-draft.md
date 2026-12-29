# ERD Draft — [Your Product Name]
Author: Talha Tahir
Date: 29 Dec, 2026
Status: Draft before Chapter 5 implementation
![alt text](ERD-smartbazaar-1.png)
---
#### Collection inventory table

| **Collection** | **Purpose**     | **Key fields**                                         |
|:---------------|:----------------|:-------------------------------------------------------|
| **users**      | login identity  | email, passwordHash, role                              |
| **profiles**   | display info    | userId ref, displayName                                |
| **stores**     | vendor shop     | userId ref, name, address                              |
| **products**   | listings        | storeId ref, name, price, unit, stockQty, isPerishable |
| **cartitems**  | shopping cart   | userId, productId, storeId, quantity                   |
| **orders**     | checkout result | customerId, storeId, status, orderItems[] embedded     |

---
#### Embed vs reference audit
    USERS -> PROFILES
        REF. Because users entity is mainly used for auth, so no extra data needed, and no display headache. 
    USERS -> STORES
        REF. Because users entity is mainly used for auth, so no extra data needed, and no display headache. 
    STORES -> PRODUCTS
        REF. Store could have thousands of products, embed will cause heavy load on every req/res.
    USERS -> CARTITEMS
        REF. Because users entity is mainly used for auth, so no extra data needed, and no display headache. 
    PRODUCTS -> CARTITEMS
        REF. Because we want real-time product data on cart.
    STORES -> CARTITEMS
        REF. Because we want real-time store data on cart.
    USERS -> ORDERS
        REF. Because users entity is mainly used for auth, so no extra data needed, and no display headache.
    STORES -> ORDERS
        REF. Because Store_id is only need to find store.
    CARTITEMS -> ORDERS
        EMBED. Because cart items are basically products that can be modified, but we want historical authenticity. Snapshot will keep its state of purchase.