const express=require("express");
const {books}=require("../data/books.json")
const {users}= require("../data/users.json");

const {UserModel, BookModel} = require("../models/index")
const {getAllBooks, getSingleBookById, getAllIssuedBooks,addNewBook, updateOneBook, deleteBookById} = require("../controllers/book-controller")


const router =express.Router();


/**
 * Route:/books
 * Mehod: GET
 * Description: Get all the list of books in the system
 * Access:Public
 * Parameters:None
 */
// router.get('/',(req,res)=>{
//     res.status(200).json({
//         success: true,
//         data:books,
//     })
// })

router.get('/',getAllBooks)




// router.post('/',(req,res)=>{
//     //      "id":"1",
//     //     "name":"BBT",
//     //     "price":"300",
//     //     "author":"Ram"
//     const {id,name,price,author}= req.body;
//     if(!id || !name || !price || !author){
//         return res.status(400).json({
//             success: false,
//             message:"Please provide all the details"
//         })
//     }
//     const book =books.find((each)=>each.id ===id)
//     if(book){
//         res.status(409).json({
//             success:false,
//             message:"Books already exists"
//         })
//     }
//     books.push({
//         id,
//         name,
//         price,
//         author

//     })
//     res.status(201).json({
//         success:"Book created successfully"
//     })
// })

router.post('/',addNewBook)


/**
 * Route:/books: ID
 * Mehod: PUT
 * Description: Updating a book by ther id
 * Access:Public
 * Parameters:None
 */ 
router.put('/:id',updateOneBook)


// router.get('/:id',(req,res)=>{
    
//     const {id}=req.params;
//     const book =books.find((each)=>each.id === id)
    
//     if(!book){
//         return res.status(404).json({
//             success:false,
//             message:"Book not found"
//         })
//     }

//     res.status(200).json({
//         success:true,
//         data:book
//     })
// })

router.get('/:id',getSingleBookById)

/**
 * Route:/books: ID
 * Mehod: GET
 * Description: Deleting a book by their id(Check if the user still has an issued book)&&(is there any fine/penatlty to be collected)
 * Access:Public
 * Parameters:None
 */
router.delete('/:id',deleteBookById)

/**
 * Route:/issued
 * Mehod: GET
 * Description: Get all the issued books
 * Access:Public
 * Parameters:None
 */

router.get('/issued/for-user',getAllIssuedBooks);


module.exports= router;