# ERD Draft — [Your Product Name]
Author: Talha Tahir
Date: 29 Dec, 2026
Status: Draft before Chapter 5 implementation
![alt text](ERD-smartbazaar-1.png)
---
### Collection inventory table

| **Collection** | **Purpose**     | **Key fields**                                         |
|:---------------|:----------------|:-------------------------------------------------------|
| **users**      | login identity  | email, passwordHash, role                              |
| **profiles**   | display info    | userId ref, displayName                                |
| **stores**     | vendor shop     | userId ref, name, address                              |
| **products**   | listings        | storeId ref, name, price, unit, stockQty, isPerishable |
| **cartitems**  | shopping cart   | userId, productId, storeId, quantity                   |
| **orders**     | checkout result | customerId, storeId, status, orderItems[] embedded     |

---
### Embed vs reference audit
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

---
### Actors and collections
#### Vendor
    Vendor will get registered as a user, but having a VENDOR role enum. And can maintain his profile. Next, he will create a store, that store will have its user_id. Then he will be able to list the products, his all products will have his store-id, making him only CRUD his own products only. A customer can make a cart having products from multiple stores, but he will only see the products that have his store-id

#### Customer
    Customer will get registered as a user, but having a CUSTOMER role enum. And can maintain his profile. he will browse the products, he can search or filter them. He will add them to cart as per need, one cart can be consist of multiple products from multiple stores. Clicks on checkout and pays the full amount at once.

### Actor × collection table

| **Collection** | **Vendor read** | **Vendor write** | **Customer read** | **Customer write** |
|:---------------|:----------------|:-----------------|:------------------|:-------------------|
| **users**      | own             | own register     | own               | own register       |
| **profiles**   | own             | own              | own               | own                |
| **stores**     | own             | own create one   | public info       | no                 |
| **products**   | own store       | own store CRUD   | published only    | no                 |
| **cartitems**  | no              | no               | own               | own                |
| **orders**     | own store's     | status update    | own as customer   | create via checkout|

### Seed data preview
    The seed script will create the following initial data to support development, demonstration, and data-isolation testing.

    Seed data have 2 Vendors. Each vendor owns one store.
    Each store contains 5–10 products.
    Two customers, having separate accounts for testing cart ownership.
    Vendors cannot CRUD others products or store.
    Vendors and customers are kept separate to test role-based access.

### Isolation tests to implement
- [ ] Vendor cannot PATCH another vendor's product
- [ ] Vendor cannot PATCH another vendor's store
- [ ] Vendor cannot PATCH any customer's cart
- [ ] Customer cannot GET another customer's cart
- [ ] Customer cannot PATCH another customer's cart
- [ ] Customer cannot PATCH any vendor's product
- [ ] Customer cannot PATCH any vendor's store

