# library-management-system
    this is library management backend api for management of users and books 

# routes and endpoints

## users  
GET : All the list of users in system
POST : Register a user in a system 
 
## /users/{id}
GET : get a user by their id 
PUT : Updating a user by their id 
DELETE : deleting user from system by their id (check if he has any sort of issued book) && (if there is any fine or penalty )

## /users/{id}/subscription-details
GET : GET user subscription details by their id 
    >> date
    >> expire
    >> fine if any

## /books
GET : get all the books in the system 
POST : get new book in system 

## /books/{id}
GET : get a book by its id 
PUT : update info about book 
DELETE : deleting book from system 

## /books/issued
GET : get all the issued books 

## /books/issued/withFine
GET : get all the books with their fine amount 

### Subscription amount 
    >> Basic (3 months)
    >> Standard (6 months)
    >> Premium (12 months)

>> if a user misses subsription 100rs must be collected 
>> if a user misses renewal 100rs must be collected
>> if a user misses both 200rs must be collected 
