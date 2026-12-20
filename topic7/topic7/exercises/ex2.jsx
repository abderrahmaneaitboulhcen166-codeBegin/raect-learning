// understand API request :
// imagain your ecomm website have three products 
[
    {
        "id": 1,
        "name": "product1",
        "price": 130,
        "stock": 25
    },
    {
        "id": 2,
        "name": "product2",
        "price": 150,
        "stock": 10
    },
    {
        "id": 3,
        "name": "Code product3",
        "price": 180,
        "stock": 0
    }
]

// questions :
/* 
1 - the http method allow us to retrives all data is GET
2 - the endpoint whould use to retrive product id2 is /api/products/2
3 - the products who have stock 0 is out of stock (productt with id 3)
4 - its : 130 + 150 + 180 = 300 + 160 = 460 Dh
5 - its 201
6 - 404 not found
7 - json :
{
    "id" : 4,
    "name" : "product4",
    "price" : 200,
    "stock" : 15

}

*/