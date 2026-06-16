# Security Specification for Luxury Perfumes Firebase Integration

## 1. Data Invariants
- **Authentication Alignment:** A user dashboard can only view or write their own user profile data matched to their authenticated UID (`request.auth.uid`).
- **Orders Integrity:** An order cannot be registered with an incorrect `userId` that differs from the authenticated user.
- **Review Verification:** Customers can post product reviews, but only identifying themselves as the author.
- **Product Administrative Control:** Ordinary customers can read products but are strictly forbidden from creating, updating, or deleting products. Only vetted administrators whose UID is registered in the `/admins/{adminId}` path can perform modifications.
- **Chronological Validity:** The `createdAt` field on profiles and orders is immutable and must strictly match the server's authoritative clock (`request.time`).
- **Input Boundaries:** Text lengths (names, labels, review descriptions) are bound by sizing rules to mitigate Denial of Wallet attacks.

## 2. The "Dirty Dozen" Malicious Payloads (Failing Security Checklist)

Below are the 12 payloads targeting common Firestore vulnerabilities. All of these must be rejected with `PERMISSION_DENIED` by `firestore.rules`.

### Payload 1: Spurious Admin Self-Promotion
**Objective:** Add `isAdmin: true` to a regular user profile.
- Schema Target: `users/{userId}`
- Payload: `{"uid": "attacker_123", "name": "Attacker", "email": "evil@attacker.com", "isAdmin": true, "wishlist": [], "savedAddresses": [], "createdAt": "request.time", "updatedAt": "request.time"}`
- Rejected because: Profile rules block user profiles from writing their own `isAdmin` status. Role updates are restricted to strict admin lists or backend-controlled paths.

### Payload 2: Hostile Takeover of Other User's Profile
**Objective:** Attacker tries to rewrite another user's profile info.
- Target: `users/victim_uid_456`
- Payload: `{"name": "Attacker Hack", "email": "attacker@scam.com", "wishlist": []}`
- Rejected because: Rule validates `userId == request.auth.uid`.

### Payload 3: Impersonating Another User on Checkout (Order Hijack)
**Objective:** Create an order under another user's ID.
- Target: `orders/order_789`
- Payload: `{"id": "order_789", "userId": "victim_uid_456", "items": [], "totalAmount": 1500, "status": "Pending", ...}`
- Rejected because: Order creation checks that `incoming().userId == request.auth.uid`.

### Payload 4: Invalid Status Shortcutting (Instantly Deliver Order)
**Objective:** Cheat delivery mechanisms and set order status to "Delivered" on creation.
- Target: `orders/order_789`
- Payload: `{"id": "order_789", "userId": "attacker_123", "totalAmount": 120, "status": "Delivered", ...}`
- Rejected because: Initial status on checkout is locked to `"Pending"` or checked schemas.

### Payload 5: Terminal State Bypassing (Re-open Completed Orders)
**Objective:** Update an order already marked as "Delivered" or "Cancelled" to change the price or details.
- Target: `orders/order_7aa`
- Payload: `{"totalAmount": 10.00}`
- Rejected because: Terminal state transitions are locked. Once state is "Delivered", no further edits are permitted by normal clients.

### Payload 6: Product Catalog Tampering (Price Cheat)
**Objective:** Cheat and lower the price of a expensive perfume in the public directory.
- Target: `products/bleu_de_chanel`
- Payload: `{"price": 1.00}`
- Rejected because: `products` write rules require the user to be an administrator in the `/admins` collection.

### Payload 7: Denial of Wallet Injection (Junk Characters)
**Objective:** Inject a huge 2MB string into product reviews or ID path fields.
- Target: `products/prod_1/reviews/infinite_junk_string_larger_than_sizes`
- Payload: `{"rating": 5, "comment": "A" * 10000000}`
- Rejected because: Strict size-limiting validators: comment length is capped at `<= 1000`.

### Payload 8: Review Identity Spoofing (Faking Authorship)
**Objective:** Submit a review using another buyer's userId.
- Target: `products/prod_1/reviews/rev_1`
- Payload: `{"userId": "victim_uid_456", "userName": "Fake Victim", "rating": 1, "comment": "Awful product!"}`
- Rejected because: Reviews require `incoming().userId == request.auth.uid`.

### Payload 9: Forged Timestamp Creation
**Objective:** Set `createdAt` to a historical year or future time.
- Target: `users/attacker_123`
- Payload: `{"createdAt": "2010-01-01T00:00:00Z"}`
- Rejected because: `createdAt` is locked to `request.time`.

### Payload 10: Ghost Field Injection (Shadow Update)
**Objective:** Push private attributes like `"couponCodeUsed": "FREE_PERFUME_999"` into unchecked fields.
- Target: `orders/order_xyz`
- Payload: `{"ghost_field": "unrequested_value"}`
- Rejected because: `affectedKeys().hasOnly(...)` during updates blocks unrecognized parameter pollution.

### Payload 11: Bulk Unrestricted Public Profile Harvesting
**Objective:** Perform query scraping of user metadata.
- Target: `users`
- Action: List all profiles with custom filters.
- Rejected because: Blanket reads of the `users` list are disallowed. List query rules require that queries screen for the caller's specific `userId`.

### Payload 12: Orphaned Child Insertion (Detached Review)
**Objective:** Create a review referencing a product ID that does not exist.
- Target: `products/non_existent_prod/reviews/rev123`
- Rejected because: Hierarchical parent existence check via `exists(/databases/$(database)/documents/products/$(productId))` is enforced before write permissions are granted.

## 3. The Rules Testing Validation Scaffold
The patterns below are implemented in `firestore.rules`.
